# TODO - Password reset + remove security questions

## Plan steps
1. Update frontend RegisterPage to remove security question/answer fields and API calls.
2. Update backend auth routes: remove /questions and security-question validation from /register.
3. Update backend User model: remove securityQuestion/securityAnswer fields, hashing, and compareSecurityAnswer.
4. Update frontend services/api to remove any unused authAPI.getQuestions if present.
   - Completed: removed authAPI.getQuestions from src/services/api.js
5. Run basic checks (start backend/frontend) to ensure registration + forgot password work.


