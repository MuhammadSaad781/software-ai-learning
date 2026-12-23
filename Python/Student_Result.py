# Student Information

student_name = input("Enter student name: ")

python_marks = float(input("Enter Python marks: "))
javascript_marks = float(input("Enter JavaScript marks: "))
database_marks = float(input("Enter Database marks: "))

total_marks= python_marks+javascript_marks+database_marks;

average_marks=total_marks/3;
if python_marks > 50 and javascript_marks > 50 and database_marks > 50:
    Grade= "Passed";
else:
    Grade= "Failed";

print(f"Student name: {student_name}, His total marks are: {total_marks}, His total marks are: {average_marks}, and he {Grade}");