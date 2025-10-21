# API Contracts & Integration Plan

## Current Implementation Status
✅ **Frontend**: Fully functional with mock data
✅ **Design**: Modern, professional, responsive layout
✅ **Components**: All sections implemented
✅ **Interactive Features**: Search, filters, smooth scrolling working

## Mock Data Location
All mock data is stored in `/app/frontend/src/mockData.js` with the following exports:
- `heroData` - Hero section content
- `applications` - Application portal cards (9 items)
- `newsData` - News articles (3 items)
- `eventsData` - Upcoming events (4 items)
- `programsData` - Featured programs (4 items)
- `leadershipData` - Department head information
- `statisticsData` - Statistics counters (4 metrics)
- `testimonialsData` - Testimonials (3 items)
- `schoolsMapData` - School locations (5 schools)
- `socialMediaData` - Social media links (4 platforms)
- `contactData` - Contact information

## Backend Integration Plan

### Phase 1: Database Models (MongoDB)

#### 1. News Model
```python
{
  "_id": ObjectId,
  "title": str,
  "excerpt": str,
  "content": str,  # Full article content
  "date": datetime,
  "category": str,  # Policy, Activity, Innovation, Achievement
  "image": str,  # Image URL
  "author": str,
  "status": str,  # draft, published
  "created_at": datetime,
  "updated_at": datetime
}
```

#### 2. Events Model
```python
{
  "_id": ObjectId,
  "title": str,
  "description": str,
  "date": datetime,
  "location": str,
  "status": str,  # upcoming, ongoing, completed
  "created_at": datetime,
  "updated_at": datetime
}
```

#### 3. Programs Model
```python
{
  "_id": ObjectId,
  "title": str,
  "description": str,
  "image": str,
  "details": str,  # Full program details
  "status": str,  # active, planned, completed
  "created_at": datetime,
  "updated_at": datetime
}
```

#### 4. Schools Model
```python
{
  "_id": ObjectId,
  "name": str,
  "type": str,  # Elementary, Junior High, High School
  "status": str,  # Public, Private
  "principal": str,
  "address": str,
  "phone": str,
  "email": str,
  "lat": float,
  "lng": float,
  "created_at": datetime,
  "updated_at": datetime
}
```

#### 5. Applications Model
```python
{
  "_id": ObjectId,
  "name": str,
  "description": str,
  "icon": str,
  "category": str,  # Teacher, Student, School, Public
  "url": str,
  "status": str,  # active, maintenance
  "order": int,  # Display order
  "created_at": datetime,
  "updated_at": datetime
}
```

#### 6. Testimonials Model
```python
{
  "_id": ObjectId,
  "name": str,
  "role": str,
  "school": str,
  "message": str,
  "avatar": str,
  "status": str,  # approved, pending
  "created_at": datetime,
  "updated_at": datetime
}
```

### Phase 2: API Endpoints

#### News Endpoints
- `GET /api/news` - Get all published news (with pagination)
  - Query params: `?page=1&limit=10&category=Policy`
  - Response: `{ news: [...], total: int, page: int, pages: int }`

- `GET /api/news/:id` - Get single news article
  - Response: `{ news: {...} }`

- `POST /api/news` - Create news (admin only - future)
- `PUT /api/news/:id` - Update news (admin only - future)
- `DELETE /api/news/:id` - Delete news (admin only - future)

#### Events Endpoints
- `GET /api/events` - Get all upcoming events
  - Query params: `?status=upcoming&limit=10`
  - Response: `{ events: [...], total: int }`

- `GET /api/events/:id` - Get single event

#### Programs Endpoints
- `GET /api/programs` - Get all active programs
  - Response: `{ programs: [...] }`

- `GET /api/programs/:id` - Get single program details

#### Schools Endpoints
- `GET /api/schools` - Get all schools with filters
  - Query params: `?type=Elementary&status=Public`
  - Response: `{ schools: [...], total: int }`

- `GET /api/schools/:id` - Get single school details

#### Applications Endpoints
- `GET /api/applications` - Get all active applications
  - Query params: `?category=Teacher`
  - Response: `{ applications: [...] }`

#### Testimonials Endpoints
- `GET /api/testimonials` - Get approved testimonials
  - Response: `{ testimonials: [...] }`

#### Statistics Endpoint
- `GET /api/statistics` - Get current statistics
  - Response: `{ statistics: { schools: int, teachers: int, students: int, programs: int } }`

### Phase 3: Frontend Integration

#### Files to Update:
1. **Hero.jsx** - Already using mockData, backend-ready
2. **ApplicationPortal.jsx** - Replace `applications` import with API call
   ```javascript
   useEffect(() => {
     axios.get(`${API}/applications`).then(res => setApplications(res.data.applications));
   }, []);
   ```

3. **NewsSection.jsx** - Replace `newsData` import with API call
   ```javascript
   useEffect(() => {
     axios.get(`${API}/news?limit=3`).then(res => setNews(res.data.news));
   }, []);
   ```

4. **EventsSection.jsx** - Replace `eventsData` import with API call
   ```javascript
   useEffect(() => {
     axios.get(`${API}/events?status=upcoming`).then(res => setEvents(res.data.events));
   }, []);
   ```

5. **ProgramsSection.jsx** - Replace `programsData` import with API call
   ```javascript
   useEffect(() => {
     axios.get(`${API}/programs`).then(res => setPrograms(res.data.programs));
   }, []);
   ```

6. **AboutSection.jsx** - Replace testimonials and statistics with API calls
   ```javascript
   useEffect(() => {
     axios.get(`${API}/testimonials`).then(res => setTestimonials(res.data.testimonials));
     axios.get(`${API}/statistics`).then(res => setStatistics(res.data.statistics));
   }, []);
   ```

7. **SchoolMap.jsx** - Replace `schoolsMapData` import with API call
   ```javascript
   useEffect(() => {
     axios.get(`${API}/schools`).then(res => setSchools(res.data.schools));
   }, []);
   ```

### Phase 4: Admin Panel (Future Enhancement)
- Admin authentication system
- CRUD operations for all content types
- Image upload functionality
- Content approval workflow

## Testing Strategy
1. Test each API endpoint with sample data
2. Verify frontend integration displays data correctly
3. Test search and filter functionality with backend data
4. Verify responsive design on mobile devices
5. Test smooth scrolling and navigation

## Notes
- Current mock data structure matches planned backend models
- Frontend components are designed to be backend-agnostic
- All API calls will use existing `BACKEND_URL` from `.env`
- Error handling and loading states will be added during integration
