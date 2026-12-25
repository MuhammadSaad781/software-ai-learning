
# DAY 3 — PYTHON STRINGS

# 1. String declaration
first_name = "Saad"
country = "Italy"
greeting = f"Hello, welcome to {country}"

print("1. String declaration:")
print(first_name, country, greeting)


# 2. String length
language = "JavaScript"

print("\n2. String length:")
print(len(language))  # 10


# 3. Character access and indexing
language = "Python"

print("\n3. Character access:")
print(language[0])   # P
print(language[1])   # y
print(language[2])   # t
print(language[-1])  # n
print(language[-2])  # o


# 4. String slicing
word = "Programming"

print("\n4. String slicing:")
print(word[0:4])   # Prog
print(word[4:8])   # ramm
print(word[0:7])   # Program
print(word[:4])    # Prog
print(word[4:])    # ramming
print(word[-3:])   # ing


# 5. Checking string content
message = "I am learning Python"

print("\n5. Checking string content:")
print("Python" in message)       # True
print("JavaScript" in message)   # False
print(message.startswith("I am"))  # True
print(message.endswith("Python"))  # True


# 6. Changing letter case
name = "Muhammad Saad"

print("\n6. Changing letter case:")
print(name.upper())  # MUHAMMAD SAAD
print(name.lower())  # muhammad saad
print(name.title())  # Muhammad Saad


# 7. Removing unnecessary spaces
email = "   SAAD@GMAIL.COM   "

print("\n7. Removing spaces:")
print(email.strip())   # SAAD@GMAIL.COM
print(email.lstrip())  # SAAD@GMAIL.COM
print(email.rstrip())  # SAAD@GMAIL.COM


# 8. Replacing text
message = "I love Python"

print("\n8. Replacing text:")
print(message.replace("Python", "JavaScript"))

text = "apple apple apple"
print(text.replace("apple", "orange"))
# orange orange orange


# 9. Splitting a string into a list
skills = "React,Node.js,Python"

skills_list = skills.split(",")

print("\n9. Splitting:")
print(skills_list)
# ['React', 'Node.js', 'Python']


# 10. Joining a list into a string
skills = ["React", "Node.js", "Python"]

joined_skills = " | ".join(skills)

print("\n10. Joining:")
print(joined_skills)
# React | Node.js | Python


# 11. Combining string and list methods
raw_skills = " React,Node.js,Python,React "

cleaned_skills = raw_skills.strip().split(",")

upper_case_skills = [
    skill.upper() for skill in cleaned_skills
]

print("\n11. Combining methods:")
print(upper_case_skills)
print("PYTHON" in upper_case_skills)
print(" | ".join(upper_case_skills))


# 12. F-strings
developer = "Saad"
skill = "Python"
experience = 5

profile = (
    f"My name is {developer}. "
    f"I know {skill} and have {experience} years of experience."
)

print("\n12. F-strings:")
print(profile)


# 13. String formatting
price = 19.9999

print("\n13. String formatting:")
print(f"Price: €{price:.2f}")  # Price: €20.00


# 14. String immutability
username = "Saad"

# Strings cannot be changed character by character.
# username[0] = "B"  # This would raise TypeError.

username = "Muhammad"

print("\n14. String immutability:")
print(username)


# 15. Practical exercise — clean an email
raw_email = "   SAAD@GMAIL.COM   "

cleaned_email = raw_email.strip()
cleaned_email = cleaned_email.lower()

is_gmail = cleaned_email.endswith("@gmail.com")

print("\n15. Email cleaning:")
print(f"""Cleaned email: {cleaned_email}
Valid Gmail: {is_gmail}""")


# 16. Practical exercise — clean a username
raw_name = "   mUhAmMaD sAaD   "

result = raw_name.strip()
result = result.lower()
result = result.replace("muhammad", "saad")
result = result.upper()

print("\n16. Username cleaning:")
print(f"Cleaned username: {result}")
# Cleaned username: SAAD SAAD
