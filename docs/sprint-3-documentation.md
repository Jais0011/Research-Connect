Sprint 3 – Implementation Documentation

**Project:** Research Connect  
**Course:** ITSC 3155 – Software Engineering  
**Group:** 10  
**Sprint Period:** December 4–9, 2026

---1. Implementation Progress---

During Sprint 3, our main focus was reviewing our existing implementation, improving the functionality of Research Connect, and identifying areas that still needed development. We wanted to make sure that our website was moving closer to the original prototype we created in Figma.

Going into Sprint 3, our team had already implemented several important features:

- Student and faculty authentication through Firebase.
- Student dashboard for discovering research opportunities.
- Ability to save and remove research projects.
- Ability to view saved projects through the My Applications page.
- Student profile displaying basic academic information.
- A separate dashboard for faculty members.
- Ability for professors to edit, archive, and restore research projects.
- Database integration through Firebase Firestore.

Our saved projects feature was successfully implemented and marked as completed on GitHub. Students can save projects they are interested in and return to them later without having to search for them again.

Some features still require additional development. These include completing the application process, improving the search functionality, making student profiles fully editable, and expanding project details.

Our previous automated testing results showed that 31 unit and UI tests and 6 database tests passed. The production build and code quality checks also passed. These results provide a good foundation for further development during Sprint 3.

---2. Technical Challenges---

One of the main technical challenges throughout the development process was integrating Firebase with our website. Authentication and database connections required proper configuration before students and professors could access their respective dashboards.

We used Firebase emulators to make development and testing easier. This allowed us to test features locally without affecting the shared database.

Another challenge was managing the differences between student and faculty accounts. Since both types of users have different responsibilities, we needed to make sure that students could not access functionality intended for professors.

We also had to consider how to protect user information stored in our database. During Sprint 3, we added security-related tasks to our GitHub project board. These included reviewing Firestore security rules, verifying account permissions, and improving input validation.

Working on the same project through GitHub also required coordination between team members. Using separate branches and pull requests helped us keep individual changes organized before combining them into the main project.

---3. Engineering Decisions---

One of our biggest engineering decisions was choosing Firebase as our backend solution. We chose Firebase because it provides authentication and database services without requiring us to develop an entirely separate backend server. It also works well with React and TypeScript, which we use for our frontend.

We decided to separate the student and faculty dashboards because each type of user has different needs. Students mainly want to discover, save, and apply for research opportunities. Professors need tools to manage their projects and find qualified students.

Another important decision was implementing the saved projects feature early in development. We wanted students to be able to explore different opportunities without feeling pressured to apply immediately.

We also decided to keep the website simple and easy to navigate. Finding research opportunities can already be overwhelming for students, so we did not want to make the experience more complicated than necessary.

Lastly, we prioritized security-related tasks during Sprint 3. Protecting student information and preventing unauthorized access are important, especially if Research Connect were to be used in a real university environment.

---4. Sprint Reflection---

---What went well---

One of the strongest parts of our project was establishing the main functionality of Research Connect. We were able to move beyond our original Figma prototype and develop features that interact with an actual database.

The successful implementation of saved projects, authentication, and faculty project management gave us a solid foundation. Our previous automated testing results also helped demonstrate that several important parts of the application were working.

---What needs improvement---

One area where our group could improve is communication and time management. Since different team members are responsible for different parts of the website, it is important to communicate changes regularly.

We could also improve how frequently we update our GitHub project board. Keeping task statuses updated would make it easier for everyone to understand what has been completed and what still needs attention.

Another area of improvement is testing more features together instead of only testing them individually.

---What we learned---

Throughout this project, we learned that software engineering involves much more than simply writing code. Planning, testing, communication, security, and documentation are all important parts of developing a functional application.

We also gained experience working with Firebase, React, TypeScript, GitHub, and database security. This project helped us better understand how different parts of a website communicate with each other and how development teams work together.

5. Next Steps

Although we have made significant progress, there are still several areas that could be improved in future development.

Our main priority moving forward would be to improve the security and reliability of Research Connect while completing the remaining student features.

If we were to continue developing this project beyond the semester, we would also focus on improving project recommendations, supporting document uploads, and collecting feedback from actual UNC Charlotte students and professors.

Overall, Research Connect has helped us gain valuable experience in developing a website as a team. While there is still room for improvement, we believe our project has established a good foundation for a platform that could benefit both students and faculty.

---Project References---

- GitHub Repository: https://github.com/Jais0011/Research-Connect
- Sprint 3 Project Board: https://github.com/users/Jyepez03/projects/2
- Sprint 3 Management Documentation: https://github.com/Jais0011/Research-Connect/blob/main/docs/sprint-3-management.md
- Automated Testing Documentation: https://github.com/Jais0011/Research-Connect/tree/main/docs/testing
- Feature Implementation: https://github.com/Jais0011/Research-Connect/pull/7
