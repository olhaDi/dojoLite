# User Authorization Test Plan

## Application Overview

Dojo LMS Lite requires users to sign in with email and password on `/sign-in`. After a successful
sign-in the user lands on `/dashboard` (heading "Моє навчання") and sees their display name in the
header, next to a "Вийти" (sign out) button. Signing out ends the session and protected pages such
as `/dashboard` redirect anonymous visitors back to `/sign-in`. A wrong password keeps the user on
`/sign-in` and shows an error alert. The UI is in Ukrainian and has no data-test attributes. Test
accounts come from `USERS` in `e2e-tests/data/users.ts` (seeded student: `USERS.student`).

This plan covers only the basic sign-in / sign-out scenarios.

## Test Scenarios

<!-- prettier-ignore-start -->

### 1. User Authorization

**Seed:** `e2e-tests/tests/seed.spec.ts`

The seed starts every scenario as an anonymous user on `/sign-in`.

#### 1.1. student-signs-in-with-valid-credentials

**File:** `e2e-tests/tests/auth/student-signs-in-with-valid-credentials.spec.ts`

**Steps:**
  1. Type the `USERS.student` email into the "Email" field
    - expect: the field contains the student email
  2. Type the `USERS.student` password into the "Пароль" field
    - expect: the field contains the entered password (masked)
  3. Click the "Увійти" button
    - expect: the page URL is `/dashboard`
    - expect: the heading "Моє навчання" (level 1) is visible
    - expect: the header shows the username `USERS.student.name` ("Студент")
    - expect: the header shows the "Вийти" button

#### 1.2. student-signs-out

**File:** `e2e-tests/tests/auth/student-signs-out.spec.ts`

**Steps:**
  1. Sign in as `USERS.student` (fill "Email" and "Пароль", click "Увійти")
    - expect: the page URL is `/dashboard`
    - expect: the heading "Моє навчання" is visible
    - expect: the header shows "Студент"
  2. Click the "Вийти" button in the header
    - expect: the page URL is `/sign-in`
    - expect: the "Увійти" button is visible
  3. Navigate directly to `/dashboard`
    - expect: the user is redirected to `/sign-in`
    - expect: the "Увійти" button is visible
    - expect: the heading "Моє навчання" is not shown

#### 1.3. sign-in-with-wrong-password-shows-error

**File:** `e2e-tests/tests/auth/sign-in-with-wrong-password-shows-error.spec.ts`

**Steps:**
  1. Type the `USERS.student` email into the "Email" field
    - expect: the field contains the student email
  2. Type an incorrect password (for example "Wrong-password-1!") into the "Пароль" field
    - expect: the field contains the entered password (masked)
  3. Click the "Увійти" button
    - expect: an alert with the text "Неправильний email або пароль" is visible
    - expect: the page URL stays `/sign-in`
    - expect: the "Увійти" button is still visible
    - expect: no header username or "Вийти" button is shown

<!-- prettier-ignore-end -->
