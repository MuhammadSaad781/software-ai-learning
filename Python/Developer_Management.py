
developer = {
    "name": "Saad",
    "age": 26,
    "country": "Italy",
    "skills": ["React", "JavaScript", "Node.js", "Python"],
    "experience": {
        "years": 5,
        "level": "intermediate"
    }
}

# Access developer name
print(developer["name"])

# Add a skill
developer["skills"].append("FastAPI")

# Update experience level
developer["experience"]["level"] = "Advanced"

# Print individual skills
for skill in developer["skills"]:
    print(skill)

# Print dictionary keys
print(developer.keys())

# Count skills
print(len(developer["skills"]))

# Tuple and unpacking
profile_summary = (
    developer["name"],
    developer["age"],
    developer["country"]
)

name, age, country = profile_summary

print(name)
print(age)
print(country)
