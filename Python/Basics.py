# ============================================================
# PYTHON FUNDAMENTALS - REFERENCE NOTES
# ============================================================
# Purpose:
# This file documents the Python fundamentals I've learned.
# It is designed to be a reference for future revision.
#
# Run this file using:
# python3 Python/Basics.py
# ============================================================


# ============================================================
# 1. VARIABLES
# ============================================================

# A variable stores a value in memory.
# Python does not require let, const, or var.

name = "Saad"
age = 27
country = "Italy"
is_learning_ai = True

print("\n--- VARIABLES ---")

print(name)
print(age)
print(country)
print(is_learning_ai)


# Python is dynamically typed.
# We can assign a different type of value to the same variable.

price = 250
print(type(price))  # int

price = "250"
print(type(price))  # str


# Naming conventions:
# Use snake_case in Python.
# Example: student_name, total_price, is_active

student_name = "Saad"
total_price = 99.99


# ============================================================
# 2. DATA TYPES
# ============================================================

# Common built-in Python data types:

# str   = Text
# int   = Whole numbers
# float = Decimal numbers
# bool  = True or False
# list  = Ordered, changeable collection
# tuple = Ordered, unchangeable collection
# dict  = Key-value collection
# set   = Collection of unique values
# None  = Represents no value

print("\n--- DATA TYPES ---")

name = "Saad"
age = 27
height = 5.10
is_student = True
nothing = None

print(type(name))        # <class 'str'>
print(type(age))         # <class 'int'>
print(type(height))      # <class 'float'>
print(type(is_student))  # <class 'bool'>
print(type(nothing))     # <class 'NoneType'>


# ============================================================
# 3. TYPE CONVERSION
# ============================================================

# Type conversion changes a value from one data type to another.

print("\n--- TYPE CONVERSION ---")

# Convert to integer
number = int("100")
print(number)            # 100
print(type(number))      # <class 'int'>

# Convert to float
decimal_number = float("19.99")
print(decimal_number)    # 19.99

# Convert to string
text = str(250)
print(text)              # "250"
print(type(text))        # <class 'str'>

# Convert to Boolean
print(bool(0))           # False
print(bool(1))           # True
print(bool(""))          # False
print(bool("Hello"))     # True
print(bool("0"))         # True
print(bool("False"))     # True
print(bool(None))        # False

# Important:
# Non-empty strings are True, even if they contain "False" or "0".
# Zero, empty strings, and None are False.


# ============================================================
# 4. F-STRINGS
# ============================================================

# F-strings allow variables and expressions inside strings.
# They are similar to JavaScript template literals.

print("\n--- F-STRINGS ---")

name = "Saad"
age = 27
price = 19.99
quantity = 3

print(f"My name is {name}.")
print(f"I am {age} years old.")

# We can also perform calculations inside an f-string.
print(f"Total price: {price * quantity}")

# Format a number to 2 decimal places.
print(f"Formatted total: {price * quantity:.2f} EUR")

# :.2f means display 2 digits after the decimal point.
# This changes the displayed formatting, not the original value.


# ============================================================
# 5. ARITHMETIC OPERATORS
# ============================================================

print("\n--- ARITHMETIC OPERATORS ---")

a = 17
b = 5

print(a + b)   # Addition: 22
print(a - b)   # Subtraction: 12
print(a * b)   # Multiplication: 85
print(a / b)   # Division: 3.4
print(a // b)  # Floor division: 3
print(a % b)   # Modulus (remainder): 2
print(a ** b)  # Exponentiation: 1419857

# Operator precedence:
# Multiplication and division happen before addition and subtraction.

print(10 + 5 * 2)       # 20

# Parentheses change the order of operations.
print((10 + 5) * 2)     # 30


# ============================================================
# 6. COMPARISON OPERATORS
# ============================================================

# Comparison operators compare values.
# They always return True or False.

print("\n--- COMPARISON OPERATORS ---")

x = 10
y = 20

print(x == y)  # Equal to: False
print(x != y)  # Not equal to: True
print(x > y)   # Greater than: False
print(x < y)   # Less than: True
print(x >= 10) # Greater than or equal to: True
print(y <= 15) # Less than or equal to: False

# Important:
# =  assigns a value.
# == compares two values.


# ============================================================
# 7. LOGICAL OPERATORS
# ============================================================

# and = Both conditions must be True.
# or  = At least one condition must be True.
# not = Reverses a Boolean value.

print("\n--- LOGICAL OPERATORS ---")

print(True and True)    # True
print(True and False)   # False

print(True or False)    # True
print(False or False)   # False

print(not True)         # False
print(not False)        # True


# Logical operators can combine multiple conditions.

age = 27
has_account = True
is_blocked = False

can_access = age >= 18 and has_account and not is_blocked

print(can_access)       # True


# ============================================================
# 8. IF, ELIF, AND ELSE
# ============================================================

# Conditional statements allow a program to make decisions.

print("\n--- IF / ELIF / ELSE ---")

age = 17

if age >= 18:
    print("You can vote")
else:
    print("You cannot vote")


# ELIF means "else if".
# Python checks conditions from top to bottom.
# The first matching block executes.

marks = 75

if marks >= 90:
    print("Grade A")
elif marks >= 70:
    print("Grade B")
elif marks >= 50:
    print("Grade C")
else:
    print("Fail")


# ============================================================
# 9. MULTIPLE INDEPENDENT IF STATEMENTS
# ============================================================

# Separate if statements are checked independently.
# More than one block can execute.

print("\n--- INDEPENDENT IF STATEMENTS ---")

age = 25

if age >= 18:
    print("A")

if age >= 21:
    print("B")

if age >= 25:
    print("C")


# ============================================================
# 10. IMPORTANT PYTHON REMINDERS
# ============================================================

# 1. Python is case-sensitive.
#    name and Name are different variables.

# 2. Python uses indentation to define code blocks.
#    Usually, use 4 spaces.

# 3. Strings use quotes.
#    "Saad" and 'Saad' are both valid strings.

# 4. True, False, and None start with capital letters.

# 5. Use == to compare values, not =.

# 6. / returns a float, even when the answer is a whole number.
#    Example: 10 / 2 returns 5.0.


print("\n--- END OF PYTHON FUNDAMENTALS ---")