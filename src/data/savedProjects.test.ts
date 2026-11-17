import { beforeEach, describe, expect, it, vi } from 'vitest'
import { loadSavedProjects, removeSavedProject, saveSavedProject } from './savedProjects'
import { loadRecordsBy, removeRecord, saveRecord } from './firestore'

// Mock the persistence boundary: unit tests never initialize Firebase or use a database.
vi.mock('./firestore', () => ({
  loadRecordsBy: vi.fn(),
  removeRecord: vi.fn(),
  saveRecord: vi.fn(),
}))

const saved = { id: 'student-1_project-1', studentId: 'student-1', projectId: 'project-1' }

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(loadRecordsBy).mockResolvedValue([])
  vi.mocked(saveRecord).mockResolvedValue(saved)
})

describe('Save projects for later — data-access behavior', () => {
  it('saves a new bookmark for the student', async () => {
    await expect(saveSavedProject('student-1', 'project-1')).resolves.toEqual(saved)
    expect(saveRecord).toHaveBeenCalledExactlyOnceWith('savedProjects', saved)
  })

  it('returns an existing bookmark without writing a duplicate', async () => {
    vi.mocked(loadRecordsBy).mockResolvedValue([saved])
    await expect(saveSavedProject('student-1', 'project-1')).resolves.toEqual(saved)
    expect(saveRecord).not.toHaveBeenCalled()
  })

  it('queries bookmarks for only the requested student', async () => {
    vi.mocked(loadRecordsBy).mockResolvedValue([saved])
    await expect(loadSavedProjects('student-1')).resolves.toEqual([saved])
    expect(loadRecordsBy).toHaveBeenCalledExactlyOnceWith('savedProjects', 'studentId', 'student-1')
  })

  it('removes the requested bookmark', async () => {
    await removeSavedProject('student-1', 'project-1')
    expect(removeRecord).toHaveBeenCalledExactlyOnceWith('savedProjects', saved.id)
  })

  it.each([
    ['', 'project-1'], ['student-1', ''], ['student/1', 'project-1'],
    ['student-1', 'project/1'], ['student_1', 'project-1'], ['student-1', 'project_1'],
  ])('rejects invalid IDs (%s, %s) before accessing storage', async (studentId, projectId) => {
    await expect(saveSavedProject(studentId, projectId)).rejects.toThrow('Saved project IDs')
    expect(loadRecordsBy).not.toHaveBeenCalled()
    expect(saveRecord).not.toHaveBeenCalled()
    expect(() => removeSavedProject(studentId, projectId)).toThrow('Saved project IDs')
    expect(removeRecord).not.toHaveBeenCalled()
  })

  it('propagates read failures without attempting a write', async () => {
    const error = new Error('permission-denied')
    vi.mocked(loadRecordsBy).mockRejectedValue(error)
    await expect(saveSavedProject('student-1', 'project-1')).rejects.toBe(error)
    expect(saveRecord).not.toHaveBeenCalled()
  })

  it('propagates write failures instead of reporting success', async () => {
    const error = new Error('unavailable')
    vi.mocked(saveRecord).mockRejectedValue(error)
    await expect(saveSavedProject('student-1', 'project-1')).rejects.toBe(error)
  })

  it('propagates delete failures', async () => {
    const error = new Error('permission-denied')
    vi.mocked(removeRecord).mockRejectedValue(error)
    await expect(removeSavedProject('student-1', 'project-1')).rejects.toBe(error)
  })
})
