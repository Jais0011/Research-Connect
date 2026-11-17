import { readFileSync } from 'node:fs'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { initializeTestEnvironment, type RulesTestContext, type RulesTestEnvironment } from '@firebase/rules-unit-testing'
import { collection, doc, getDocs, setDoc } from 'firebase/firestore'

// This suite can only connect to a dedicated local demo database.
// The real application initializer is replaced, so .env.local is never used.
let environment: RulesTestEnvironment
let database: ReturnType<RulesTestContext['firestore']>
vi.mock('../firebase', () => ({ db: database }))
let data: typeof import('./savedProjects')
const studentId = 'part7-student'
const projectId = 'part7-project'

beforeAll(async () => {
  if (process.env.FIRESTORE_EMULATOR_HOST !== '127.0.0.1:8180') {
    throw new Error('Run npm run test:db; this suite requires the isolated local emulator on port 8180.')
  }
  environment = await initializeTestEnvironment({
    projectId: 'demo-research-connect-tests',
    firestore: { host: '127.0.0.1', port: 8180, rules: readFileSync('firestore.rules', 'utf8') },
  })
  database = environment.authenticatedContext(studentId).firestore()
  data = await import('./savedProjects')
})

beforeEach(async () => {
  await environment.clearFirestore()
  await environment.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore()
    await setDoc(doc(db, 'accounts', studentId), { id: studentId, role: 'student' })
    await setDoc(doc(db, 'projects', projectId), { id: projectId, status: 'open' })
    await setDoc(doc(db, 'savedProjects', 'other-student_part7-project'), {
      id: 'other-student_part7-project', studentId: 'other-student', projectId,
    })
  })
})

afterAll(async () => {
  if (environment) {
    try { await environment.clearFirestore() } finally { await environment.cleanup() }
  }
})

describe('Save projects for later — real Firestore operations and rules', () => {
  it('persists a bookmark and reads it back through the data-access layer', async () => {
    const saved = await data.saveSavedProject(studentId, projectId)
    expect(saved.createdAt).toBeDefined()
    expect(saved.updatedAt).toBeDefined()
    expect(await data.loadSavedProjects(studentId)).toEqual([saved])
  })

  it('saving twice creates only one bookmark and preserves its timestamps', async () => {
    const first = await data.saveSavedProject(studentId, projectId)
    const second = await data.saveSavedProject(studentId, projectId)
    expect(second).toEqual(first)
    expect(await data.loadSavedProjects(studentId)).toHaveLength(1)
  })

  it('removes a bookmark without modifying another student’s records', async () => {
    await data.saveSavedProject(studentId, projectId)
    await data.removeSavedProject(studentId, projectId)
    expect(await data.loadSavedProjects(studentId)).toEqual([])
    await environment.withSecurityRulesDisabled(async (context) => {
      const records = await getDocs(collection(context.firestore(), 'savedProjects'))
      expect(records.docs.map((record) => record.id)).toEqual(['other-student_part7-project'])
    })
  })

  it('rejects invalid input without creating any student bookmarks', async () => {
    await expect(data.saveSavedProject(studentId, '')).rejects.toThrow('Saved project IDs')
    expect(await data.loadSavedProjects(studentId)).toEqual([])
  })

  it('denies saving a nonexistent project', async () => {
    await expect(data.saveSavedProject(studentId, 'missing-project')).rejects.toMatchObject({ code: 'permission-denied' })
    expect(await data.loadSavedProjects(studentId)).toEqual([])
  })

  it('denies reading or deleting another student’s bookmarks', async () => {
    await expect(data.loadSavedProjects('other-student')).rejects.toMatchObject({ code: 'permission-denied' })
    await expect(data.removeSavedProject('other-student', projectId)).rejects.toMatchObject({ code: 'permission-denied' })
  })
})
