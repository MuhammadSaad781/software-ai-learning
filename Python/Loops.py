
# ==========================================
# DAY 4: PYTHON LOOPS
# ==========================================


# 1. FOR LOOP
# Iterate through a list.

skills = [
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "TypeScript"
]

for skill in skills:
    print(skill)


# 2. FOR LOOP WITH F-STRINGS

for skill in skills:
    print(f"My skill: {skill}")


# 3. RANGE()
# Generate numbers from 1 to 10.

for i in range(1, 11):
    print(i)


# 4. RANGE() WITH STEP
# Generate numbers in increments of 5.

for i in range(5, 31, 5):
    print(i)


# 5. ENUMERATE()
# Get both index and value.

for index, skill in enumerate(skills):
    print(index, skill)


# 6. ENUMERATE() STARTING FROM 1

for index, skill in enumerate(skills, start=1):
    print(f"{index}. {skill}")


# 7. DICTIONARY ITERATION
# Loop through dictionary keys.

developer = {
    "name": "Saad",
    "age": 27,
    "country": "Italy",
    "profession": "Software Engineer"
}

for key in developer:
    print(key)


# 8. DICTIONARY ITEMS()
# Get both keys and values.

for key, value in developer.items():
    print(f"{key}: {value}")


# 9. BREAK
# Stop the loop when a condition is met.

technologies = ["JavaScript", "React", "Node.js", "Python"]

for technology in technologies:
    if technology == "Node.js":
        break

    print(technology)


# 10. CONTINUE
# Skip the current iteration.

numbers = [1, 2, 3, 4, 5, 6]

for number in numbers:
    if number % 2 == 0:
        continue

    print(number)


# 11. LOOPS WITH CONDITIONS
# Print active developers.

developers = [
    {"name": "Saad", "active": True},
    {"name": "Ali", "active": False},
    {"name": "Sara", "active": True},
    {"name": "John", "active": False}
]

for developer in developers:
    if developer["active"] == True:
        print(developer["name"])


# 12. LOOPS WITH CONTINUE
# Skip inactive developers.

for developer in developers:
    if developer["active"] == False:
        continue

    print(developer["name"])


# ==========================================
# QUICK REFERENCE
# ==========================================
#
# for item in list     -> Iterate through list values
# range()              -> Generate number sequences
# enumerate()          -> Get index and value
# dictionary.items()   -> Get keys and values
# break                -> Stop the loop
# continue             -> Skip current iteration
#
