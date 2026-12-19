PRAGMA foreign_keys=ON;
CREATE TABLE departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(80) NOT NULL UNIQUE
  );
  CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    dept_id INT NOT NULL,
    marks INT CHECK (marks BETWEEN 0 AND 100),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
  );
  CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    fee DECIMAL(8,2) NOT NULL CHECK (fee >= 0)
  );
  CREATE TABLE enrollments (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enrolled_on DATE NOT NULL,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
  );
INSERT INTO departments VALUES (10,'Computer Science'), (20,'Electronics');
 INSERT INTO students VALUES
   (1,'Anu',10,84), (2,'Bala',10,64), (3,'Charan',20,76),
   (4,'Diya',20,91), (5,'Esha',10,NULL);
 INSERT INTO courses VALUES
   (101,'SQL Basics',500), (102,'Web Design',600),
   (103,'Data Modeling',700), (104,'Cloud Basics',800);
 INSERT INTO enrollments VALUES
   (1,101,'2026-01-10'), (1,102,'2026-02-01'),
   (2,101,'2026-01-12'), (3,103,'2026-01-20'),
   (4,101,'2026-02-05'), (4,103,'2026-02-06');
