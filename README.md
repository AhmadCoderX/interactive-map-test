# Interactive Event Seating Map

A React + TypeScript application that renders an interactive seating map for events, allowing users to select up to 8 seats with smooth performance for large venues (~15,000 seats).

## Quick Start

```bash
pnpm install
pnpm dev
```

The application will be available at `http://localhost:5173`.

## Architecture Choices & Trade-offs

### SVG over Canvas

**Choice**: Used SVG for rendering the seating map.

**Rationale**:
- **Accessibility**: SVG elements can have proper ARIA attributes, making them accessible to screen readers
- **CSS Styling**: SVG elements can be styled with CSS, allowing for easier theming and responsive design
- **React Integration**: SVG works seamlessly with React's declarative rendering model
- **DOM-based**: Each seat is a DOM element, making it easier to attach event handlers and manage focus

**Trade-off**: SVG can be slower than Canvas for very large datasets (10k+ elements), but with proper memoization and optimization, we achieve smooth 60fps performance even with 15,000 seats.

### Custom Hooks over Context API

**Choice**: Used custom hooks (`useSeatSelection`, `useVenueData`, `useKeyboardNavigation`) instead of React Context.

**Rationale**:
- **Simplicity**: Custom hooks reduce boilerplate and make the code more readable
- **Flexibility**: Hooks can be composed and reused more easily
- **Performance**: Avoids unnecessary re-renders that can occur with Context providers
- **Testability**: Hooks are easier to test in isolation

**Trade-off**: Context API would provide a more centralized state management solution, but for this use case, hooks provide sufficient functionality with less complexity.

### localStorage over IndexedDB

**Choice**: Used localStorage for persisting seat selections.

**Rationale**:
- **Simplicity**: localStorage API is straightforward and synchronous
- **Requirements**: The assignment requirements specifically mentioned localStorage
- **Data Size**: Seat IDs are small strings, well within localStorage limits
- **No Complex Queries**: We only need to store/retrieve an array of seat IDs

**Trade-off**: IndexedDB would be better for larger datasets or complex queries, but it adds unnecessary complexity for this use case.

### Performance Optimizations

**Memoization Strategy**:
- Used `React.memo` for the `Seat` component to prevent unnecessary re-renders
- Used `useMemo` for expensive calculations (though minimal in this case since coordinates are absolute)
- Used `useCallback` for event handlers to maintain referential equality

**Why This Works**:
- With 15,000 seats, re-rendering all seats on every state change would be expensive
- Memoization ensures only changed seats re-render
- SVG groups help organize seats by section, improving rendering performance

### Accessibility Approach

**Implementation**:
- All interactive seats have `aria-label` attributes with descriptive text
- Seats use `role="button"` for semantic meaning
- Keyboard navigation: Tab, Arrow keys, Enter/Space
- Focus indicators are clearly visible
- Screen reader announcements for seat selection

**Rationale**: Following WCAG 2.1 AA guidelines ensures the application is usable by everyone, including users with disabilities.

## Project Structure

```
src/
├── types/           # TypeScript type definitions
├── constants/       # Centralized constants (DRY principle)
├── hooks/           # Custom React hooks
├── components/      # React components
├── utils/           # Utility functions
├── styles/          # CSS variables and global styles
└── test-utils/      # Test utilities and helpers

e2e/                 # Playwright E2E tests
public/              # Static assets (venue.json)
```

## Dependencies

### Core
- **React 19.2.0**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server

### Testing
- **Vitest**: Unit testing framework
- **@testing-library/react**: React component testing utilities
- **@playwright/test**: E2E and component testing
- **@playwright/experimental-ct-react**: Playwright React component testing

### Utilities
- **clsx**: Conditional class names (DRY principle)

## Running Tests

### Unit Tests (Vitest)
```bash
pnpm test:unit          # Run once
pnpm test:unit:watch    # Watch mode
pnpm test:coverage      # With coverage report
```

### Component Tests (Playwright)
```bash
pnpm test:component
```

### E2E Tests (Playwright)
```bash
pnpm test:e2e
pnpm test:ui            # Interactive UI mode
```

### All Tests
```bash
pnpm test
```

## Incomplete Features / TODOs

### Stretch Goals (Not Implemented)
- [ ] WebSocket live updates with animations
- [ ] Heat-map toggle by price tier
- [ ] "Find N adjacent seats" helper
- [ ] Pinch-zoom + pan for mobile (touch gestures)
- [ ] Dark mode toggle (WCAG 2.1 AA compliant)

### Potential Improvements
- [ ] Add loading skeleton while venue data loads
- [ ] Add toast notifications for seat selection feedback
- [ ] Add animation transitions for seat selection
- [ ] Optimize for even larger venues (20k+ seats) with virtualization
- [ ] Add seat search/filter functionality
- [ ] Add section labels on the map
- [ ] Add zoom controls for better mobile experience

## Performance Considerations

The application is optimized to handle up to 15,000 seats smoothly:

- **Memoization**: Seat components are memoized to prevent unnecessary re-renders
- **Efficient Rendering**: SVG groups organize seats by section
- **Event Handling**: Event handlers are memoized with `useCallback`
- **State Management**: Minimal state updates, only selected seats tracked

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is part of a coding assessment.
