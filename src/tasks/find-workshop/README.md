
# Task 1: Find a suitable group class

## User goal

A visitor wants to find a suitable group class at
PULSE Studio based on their interests and experience level.

The visitor opens Group Classes, selects an activity
and experience level, and views the matching classes.

From a class detail page, the visitor can explore related
activities or continue to the reservation schedule.

## User journey

1. Open Group Classes from the main navigation.
2. Select an activity.
3. Select an experience level.
4. Press Find classes.
5. Review the matching group classes.
6. Open a class detail page.
7. Review the price, schedule and group size.
8. Explore related activities or continue to Reservations.

## Where it lives

| File | Purpose |
| --- | --- |
| `src/tasks/find-workshop/filters.ts` | Reads and validates filters from the URL. |
| `src/tasks/find-workshop/queries.ts` | Converts the selected filters into database queries. |
| `src/app/(site)/workshops/page.tsx` | Displays the filter form and matching group classes. |
| `src/app/(site)/workshops/[slug]/page.tsx` | Displays detailed information about a group class. |
| `src/app/(site)/topics/[slug]/page.tsx` | Displays an activity and its related group classes. |
| `src/components/site/WorkshopFilters.tsx` | Displays the activity and experience level filters. |
| `src/components/site/WorkshopCard.tsx` | Displays the individual group class cards. |
| `src/components/site/TopicList.tsx` | Displays related activities. |
| `src/components/site/ParentLink.tsx` | Provides navigation back to the previous overview. |
| `tests/unit/filters.test.ts` | Tests filter validation and processing. |
| `tests/integration/find-workshop.test.tsx` | Tests the group class filtering functionality. |

## Available activities

PULSE Studio offers four activities:

- Yoga
- Pilates
- Strength training
- Mobility

Visitors can also filter by experience level:

- Beginner
- Intermediate

The activity options are managed through Payload CMS.

## Content model

The informational task uses two main collections:

- `workshops`: group classes and their information.
- `topics`: activities associated with group classes.

A group class can belong to multiple activities.

An activity can be associated with multiple group classes.

This many-to-many relationship allows visitors to explore
the content in both directions.

For example, Morning Yoga is associated with both Yoga
and Mobility.

The internal collection names are retained for
compatibility with the original project.

## Filtering functionality

The selected filters are stored in the URL.

For example:

`/workshops?topic=yoga&level=beginner`

The filter form uses the GET method.

This means filtered results can be bookmarked, shared
and reopened without requiring JavaScript.

When visitors return from a class detail page, their
previous filter selections are preserved.

After submitting the filters, the browser navigates
to the results section.

## Handling invalid filters

The website handles invalid or outdated filter values
without crashing.

- Empty values mean that no filter is applied.
- Unsupported experience levels are ignored.
- Unknown activities return an empty result.
- Empty results offer a Clear filters link.
- Unknown class or activity pages return a 404 page.

The original filter validation and database query
mechanisms are retained.

## Group class information

Each group class contains structured information:

- Title
- Summary
- Description
- Image
- Experience level
- Weekly schedule
- Price
- Maximum group size
- Related activities

The information is managed through Payload CMS.

The location and pricing rule are stored in the
shared Site facts global.

Prices and schedules are displayed from their
structured fields rather than repeated in descriptions.

## Visual design

The informational task follows the visual identity
of PULSE Studio:

- Dark green and soft neutral colours.
- Space Grotesk typography.
- Rounded cards and panels.
- Studio and exercise equipment photography.
- Clear information hierarchy.
- Prominent class prices.
- Consistent navigation and buttons.

The group class detail pages provide a clear
connection to the Reservations page.

## Accessibility

The filter form uses visible labels and native
selection controls.

The results section has a descriptive heading.

The page title reflects the selected filters
and matching results where applicable.

Images include descriptive alternative text.

The layout is designed for desktop and mobile
screen sizes.

Keyboard navigation and mobile usability must
be verified during final testing.

## Analytics

The existing `filter_used` analytics event is
retained.

When analytics is enabled, this event records
the selected activity and experience level.

Personal contact information is not included
in the filter event.

## Testing

The informational task should be tested for:

- Displaying all group classes.
- Filtering by activity.
- Filtering by experience level.
- Combining both filters.
- Clearing active filters.
- Handling empty results.
- Handling invalid filter values.
- Opening a group class detail page.
- Returning to the original filtered results.
- Navigating from a class to a related activity.
- Navigating from an activity to its related classes.
- Continuing to the Reservations page.
- Keyboard navigation.
- Mobile usability.

## Adaptation from the starter project

The original workshop discovery task has been
adapted into a group class discovery experience
for PULSE Studio.

The content, visual design, terminology and
navigation have been updated.

The original filtering mechanisms, URL behaviour,
database relationships and accessibility features
are retained.

Existing CMS records are managed through the
admin area. The seed does not overwrite existing
editorial content.
