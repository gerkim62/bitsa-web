# Caching Implementation Fix Progress

## Overview
Fix caching implementation across all admin server functions and actions. The pattern should be:
- Create separate "use cache" functions for data fetching that enroll to caching
- actionClient.action functions (higher-order) should call these "use cache" functions
- Each data update/create/delete should purge cache appropriately

## Server Functions - Fetch Data (enrollToCaching)

### Users
- [ ] Refactor get-users.ts: Move enrollToCaching to separate "use cache" function
  - Create `fetchUsersWithCaching()` function with "use cache" directive
  - Remove enrollToCaching from actionClient.action
  - Update actionClient.action to call the new function
- [ ] Add caching to getUserStats() function
  - Create separate "use cache" function for user stats
  - Enroll to User model caching

### Leadership
- [ ] Add caching to get-leadership.ts
  - Create `fetchLeadershipWithCaching()` function with "use cache" directive
  - Add enrollToCaching for Leadership model
  - Update actionClient.action to call the new function

### Announcements
- [ ] Add caching to get-announcements.ts
  - Create `fetchAnnouncementsWithCaching()` function with "use cache" directive
  - Add enrollToCaching for Announcement model
  - Update actionClient.action to call the new function

### Contact
- [x] Already implemented correctly with fetchContactWithCaching()

## Server Actions - Update/Create/Delete Data (purgeCache)

### Users
- [x] update-user-role.ts already has proper cache purging

### Leadership
- [ ] Check leadership actions for cache purging
  - edit-leadership.ts
  - create-leadership.ts
  - delete-leadership.ts
- [ ] Add purgeCache calls with "immediate" mode for Leadership model

### Announcements
- [ ] Check announcements actions for cache purging
  - create-announcement.ts
  - edit-announcement.ts
  - delete-announcement.ts
- [ ] Add purgeCache calls with "immediate" mode for Announcement model

### Contact
- [ ] Check contact actions for cache purging
  - update-contact.ts
- [ ] Add purgeCache calls with "immediate" mode for Contact model

## Articles (Future)
- [ ] Implement caching for article server functions
  - get-article-by-slug.ts (features/articles/server/)
  - get-articles.ts (features/articles/server/)
  - get-filtered-articles.ts (features/blog/server/)
  - get-latest-articles.ts (features/blog/server/)
- [ ] Create separate "use cache" functions with enrollToCaching for Article model
- [ ] Implement cache purging for article actions when created

## Events (Future)
- [ ] Implement caching for event server functions
  - get-featured-event.ts
  - get-filtered-events.ts
- [ ] Create separate "use cache" functions with enrollToCaching for Event model
- [ ] Implement cache purging for event actions when created

## Testing & Validation

### Cache Enrollment Testing
- [ ] Test that cache tags are properly enrolled for each model
- [ ] Verify "use cache" functions are working correctly
- [ ] Check console logs for cache enrollment messages

### Cache Purging Testing
- [ ] Test that cache is purged after create/update/delete operations
- [ ] Verify immediate vs SWR purging modes work correctly
- [ ] Check console logs for cache purging messages

### Performance Validation
- [ ] Verify that cached data is being served from cache
- [ ] Test cache invalidation works across different operations
- [ ] Monitor cache hit rates and performance improvements

## Implementation Notes

### Pattern to Follow
```typescript
// ❌ Wrong - enrollToCaching in actionClient.action
export const getData = actionClient.action(async () => {
  enrollToCaching({ model: "Model" }); // Wrong!
  return prisma.model.findMany();
});

// ✅ Correct - separate "use cache" function
async function fetchDataWithCaching() {
  "use cache";
  enrollToCaching({ model: "Model" });
  return prisma.model.findMany();
}

export const getData = actionClient.action(async () => {
  const data = await fetchDataWithCaching(); // Correct!
  return data;
});
```

### Cache Purging Pattern
```typescript
// For updates that affect specific users
purgeCache([
  {
    mode: "immediate", // or "swr" for less critical updates
    model: "User",
    id: userId, // specific entity
  },
]);

// For updates that affect all users of a model
purgeCache([
  {
    mode: "immediate",
    model: "User", // affects all users
  },
]);
```

### Cache Modes
- **"immediate"**: Use for critical updates where stale data should not be served
- **"swr"**: Use for less critical updates where serving stale data briefly is acceptable</content>
<parameter name="filePath">d:\web\bitsa-web\Caching_progress_todo.md