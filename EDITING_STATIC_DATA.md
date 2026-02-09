# Editing Static Data (Skills & Education)

## Overview

Skills and Education are now **static** (hardcoded in the frontend) to make the app more storage-effective and reduce database calls. This is perfect since these sections don't change frequently.

**Dynamic Sections (use API):**
- ✅ Projects (with video uploads)
- ✅ Contact (form submissions)

**Static Sections (edit files directly):**
- 📝 Skills
- 📝 Education

## How to Edit Skills

### File Location
```
frontend/src/components/Skills.jsx
```

### Steps to Update

1. Open [frontend/src/components/Skills.jsx](frontend/src/components/Skills.jsx)

2. Find the `skillsData` array (around line 4):

```javascript
const skillsData = [
  // Frontend Skills
  { id: 1, name: 'React', proficiency: 90, category: 'Frontend' },
  { id: 2, name: 'JavaScript', proficiency: 95, category: 'Frontend' },
  // ... more skills
];
```

3. **Add a new skill:**
```javascript
{ id: 18, name: 'Vue.js', proficiency: 85, category: 'Frontend' },
```

4. **Edit existing skill:**
```javascript
{ id: 1, name: 'React', proficiency: 95, category: 'Frontend' }, // Changed proficiency from 90 to 95
```

5. **Remove a skill:**
Simply delete the entire skill object from the array.

### Skill Properties

- **id**: Unique number (make sure it's unique)
- **name**: Skill name (e.g., "React", "Python")
- **proficiency**: Number from 0-100 (percentage)
- **category**: Must be one of: `'Frontend'`, `'Backend'`, `'Database'`, `'Tools'`

### Categories & Icons

The component automatically assigns icons based on category:
- `Frontend` → Code icon
- `Backend` → Server icon
- `Database` → Database icon
- `Tools` → Tools icon

### Example: Adding Python

```javascript
const skillsData = [
  // ... existing skills

  // Add this at the end
  { id: 18, name: 'Python', proficiency: 88, category: 'Backend' },
];
```

---

## How to Edit Education

### File Location
```
frontend/src/components/Education.jsx
```

### Steps to Update

1. Open [frontend/src/components/Education.jsx](frontend/src/components/Education.jsx)

2. Find the `educationData` array (around line 4):

```javascript
const educationData = [
  {
    id: 1,
    institution: 'University of Technology',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    startDate: '2018-09-01',
    endDate: '2022-06-01',
    description: 'Focused on software engineering...',
    grade: '3.8 GPA',
  },
  // ... more education entries
];
```

3. **Add a new education entry:**
```javascript
{
  id: 4,
  institution: 'Coursera',
  degree: 'Machine Learning Specialization',
  field: 'Artificial Intelligence',
  startDate: '2024-01-01',
  endDate: '2024-06-01',
  description: 'Completed comprehensive ML course covering neural networks, deep learning, and practical applications.',
  grade: 'Certificate',
},
```

4. **Edit existing entry:**
Change any field as needed.

5. **Remove an entry:**
Delete the entire education object from the array.

### Education Properties

- **id**: Unique number
- **institution**: School/University/Platform name
- **degree**: Degree type (e.g., "Bachelor of Science", "Bootcamp Certificate")
- **field**: Field of study (e.g., "Computer Science")
- **startDate**: Format: `'YYYY-MM-DD'`
- **endDate**: Format: `'YYYY-MM-DD'` or `null` for "Present"
- **description**: Detailed description of what you learned
- **grade**: GPA, "Certificate", "Pass", etc.

### Example: Currently Studying

If you're still studying, set `endDate` to `null`:

```javascript
{
  id: 3,
  institution: 'Online Learning Platform',
  degree: 'Advanced React & Node.js',
  field: 'Advanced Web Development',
  startDate: '2023-01-01',
  endDate: null, // This will show "Present"
  description: 'Continuous learning...',
  grade: 'In Progress',
},
```

---

## Benefits of Static Data

✅ **No Database Calls** - Faster loading
✅ **No Storage Costs** - No MongoDB storage for these sections
✅ **Easy to Update** - Just edit the file and save
✅ **Version Controlled** - Changes tracked in Git
✅ **No API Needed** - One less thing to manage

---

## After Making Changes

### Local Development

Changes appear **immediately** in development mode:
```bash
# Frontend auto-reloads on file save
cd frontend
npm run dev
```

### Production Deployment

After editing, rebuild the frontend:
```bash
cd frontend
npm run build
```

Then deploy the new build to your hosting platform.

---

## Quick Reference

### Skills Example
```javascript
{ id: 1, name: 'React', proficiency: 90, category: 'Frontend' }
```

### Education Example
```javascript
{
  id: 1,
  institution: 'University Name',
  degree: 'Bachelor of Science',
  field: 'Computer Science',
  startDate: '2018-09-01',
  endDate: '2022-06-01',
  description: 'Description here',
  grade: '3.8 GPA',
}
```

---

## Tips

1. **Keep IDs Unique**: Each skill/education entry should have a unique `id`
2. **Consistent Dates**: Use `'YYYY-MM-DD'` format for dates
3. **Categories**: Stick to the 4 skill categories for consistent icons
4. **Proficiency**: Keep between 0-100 for accurate progress bars
5. **Descriptions**: Be concise but informative

---

## Need Dynamic Management?

If you later need to manage these sections dynamically (through an admin panel), you can:

1. Convert them back to API endpoints
2. Create the backend models again
3. Add admin authentication
4. Build an admin dashboard

But for most portfolios, static data works perfectly! 🚀
