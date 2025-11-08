# Lottery Approval System

## Overview

The Running Lottery Alerts application includes a review/approval system to prevent spam and ensure quality. All user-submitted lotteries are marked as "pending" and only approved lotteries are displayed to users.

## How It Works

### Database Schema

The `Lottery` model includes an `ApprovalStatus` enum with three possible values:

- **`pending`** - Newly submitted lotteries (default status)
- **`approved`** - Reviewed and approved lotteries (visible to users)
- **`rejected`** - Rejected lotteries (not visible to users)

```prisma
enum ApprovalStatus {
  pending
  approved
  rejected
}

model Lottery {
  // ... other fields
  status ApprovalStatus @default(pending)
}
```

### API Behavior

#### GET Endpoints

All GET endpoints (`/api/lotteries` and `/api/lotteries/next`) filter results to only return approved lotteries:

```typescript
const lotteries = await prisma.lottery.findMany({
  where: {
    status: 'approved', // Only approved lotteries
  },
  // ... other query options
})
```

#### POST Endpoint

When users submit a new lottery via `/api/lotteries`, it is automatically created with `status: 'pending'` (using the database default).

The lottery is saved to the database but **will not appear** in the application until it is manually approved.

## Approving Lotteries

### Manual Approval via Prisma Studio

1. **Open Prisma Studio**:
   ```bash
   npm run db:studio
   ```

2. **Navigate to the `Lottery` model** in the UI

3. **Find pending lotteries**: Filter or search for lotteries with `status = pending`

4. **Review the lottery details** (name, dates, URLs, description, etc.)

5. **Update the status**:
   - Change `status` to `approved` to make it visible
   - Change `status` to `rejected` to hide it permanently

6. **Save changes**

### Manual Approval via SQL (Advanced)

You can also approve lotteries directly via SQL:

```sql
-- Approve a specific lottery
UPDATE lotteries 
SET status = 'approved' 
WHERE id = 'lottery-uuid-here';

-- Approve all pending lotteries (use with caution!)
UPDATE lotteries 
SET status = 'approved' 
WHERE status = 'pending';
```

### Future Admin Panel (Recommended)

For production use, consider building an admin panel with:

- Authentication (admin-only access)
- List view of pending lotteries
- Approve/Reject buttons
- Bulk actions
- Review history/audit log

## Workflow

```
User Submits Lottery
        ↓
Saved with status='pending'
        ↓
    Not visible to users
        ↓
Admin reviews in Prisma Studio
        ↓
   ┌────────┴────────┐
   ↓                 ↓
Approved          Rejected
   ↓                 ↓
Visible          Hidden
to users         forever
```

## Seed Data

The seed script (`prisma/seed.ts`) creates lotteries with `status: 'approved'` by default so they are immediately visible for testing and development.

## Database Migration Notes

- Existing lotteries in the database will have `status = NULL` until migrated
- The schema includes `@default(pending)` for new records
- Run `npm run db:seed` to reset the database with approved sample data

## Security Considerations

- Never expose pending lotteries to regular users
- Validate all input fields before approval
- Check URLs for legitimacy
- Verify dates are realistic
- Consider rate limiting on the POST endpoint to prevent spam

## TypeScript Types

The frontend includes the `ApprovalStatus` type:

```typescript
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'

export interface Lottery {
  // ... other fields
  status: ApprovalStatus
}
```

This ensures type safety across the application.
