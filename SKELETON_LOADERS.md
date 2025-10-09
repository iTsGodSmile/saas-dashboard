# 💀 Skeleton Loaders Documentation

Beautiful, animated skeleton loaders have been implemented throughout the dashboard for an improved loading experience!

---

## 🎨 Components Created

### 1. **Base Skeleton Component**
`src/components/ui/SkeletonLoader.vue`

A flexible, reusable skeleton component that can create any shape:

```vue
<SkeletonLoader width="50%" height="4" />
<SkeletonLoader :circle="true" height="12" />
<SkeletonLoader width="full" height="10" custom-class="mb-3" />
```

**Props:**
- `width`: String (default: 'full') - Can be Tailwind class or percentage
- `height`: String (default: '4') - Can be Tailwind class or px/rem
- `circle`: Boolean (default: false) - Makes it circular
- `customClass`: String - Additional CSS classes

---

### 2. **Stats Card Skeleton**
`src/components/ui/StatsCardSkeleton.vue`

Matches the exact layout of StatsCard:
- Label placeholder (50% width)
- Value placeholder (70% width)
- Same padding and rounded corners

---

### 3. **Customer List Skeleton**
`src/components/ui/CustomerListSkeleton.vue`

Shows 4 customer placeholders with:
- Circular avatar skeleton (12 height)
- Name placeholder (70% width)
- Amount placeholder (40% width)

---

### 4. **Transactions Table Skeleton**
`src/components/ui/TransactionsTableSkeleton.vue`

Full table skeleton with:
- Table header with 4 columns
- 5 transaction row placeholders
- Status badge placeholders
- Proper borders and spacing

---

### 5. **Chart Skeleton**
`src/components/ui/ChartSkeleton.vue`

Realistic chart placeholder:
- Header with title and button placeholders
- Y-axis labels (5 placeholders)
- 12 animated bar placeholders (random heights)
- X-axis labels (6 placeholders)

---

## 🎭 Animation

All skeletons use the **pulse animation**:

```css
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
```

**Duration:** 2 seconds  
**Easing:** cubic-bezier(0.4, 0, 0.6, 1)  
**Loop:** Infinite

---

## 🌓 Dark Mode Support

All skeletons automatically adapt to dark mode:
- **Light mode:** `bg-gray-200`
- **Dark mode:** `bg-gray-700`

---

## 📍 Implementation

### Dashboard View

The main dashboard now shows skeleton loaders during initial load:

```vue
<template v-if="loading">
  <!-- Stats Cards Skeleton -->
  <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
    <StatsCardSkeleton v-for="i in 4" :key="i" />
  </div>

  <!-- Chart and Customers Skeleton -->
  <div class="flex flex-col xl:flex-row gap-6 mt-6">
    <ChartSkeleton />
    <CustomerListSkeleton />
  </div>

  <!-- Transactions Table Skeleton -->
  <div class="mt-6">
    <TransactionsTableSkeleton />
  </div>
</template>
```

### Revenue Chart

The chart component has its own mini skeleton:

```vue
<div v-if="loading" class="h-full relative">
  <div class="h-full flex items-end justify-between gap-1 pb-8">
    <div v-for="i in 12" :key="i" class="flex-1 flex flex-col justify-end">
      <div 
        class="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-t w-full"
        :style="{ height: `${Math.random() * 60 + 20}%` }"
      />
    </div>
  </div>
</div>
```

---

## ✨ Features

### 1. **Realistic Layouts**
Each skeleton matches the exact layout of the actual component:
- Same spacing
- Same sizing
- Same positioning

### 2. **Smooth Animations**
Gentle pulse animation that doesn't distract but provides visual feedback

### 3. **Responsive**
All skeletons adapt to different screen sizes just like the real components

### 4. **Reusable Base Component**
The `SkeletonLoader` component can be used anywhere in the app:

```vue
<!-- Simple line -->
<SkeletonLoader width="60%" height="4" />

<!-- Avatar -->
<SkeletonLoader :circle="true" height="12" />

<!-- Custom styling -->
<SkeletonLoader 
  width="80%" 
  height="8" 
  custom-class="rounded-full mb-4" 
/>
```

---

## 🎯 Best Practices

### ✅ Do's

1. **Match the real layout** - Skeleton should look like the content it represents
2. **Keep it simple** - Don't over-complicate skeletons
3. **Use consistent spacing** - Match padding and margins
4. **Animate smoothly** - Pulse animation is subtle and pleasant

### ❌ Don'ts

1. **Don't make it too detailed** - Skeletons shouldn't look exactly like content
2. **Don't use jarring animations** - Avoid fast or flashy effects
3. **Don't forget dark mode** - Always test in both themes
4. **Don't mix skeleton styles** - Keep animations consistent

---

## 🚀 Performance

### Benefits:

1. **Perceived Performance** ⚡
   - Users see layout immediately
   - Reduces perceived wait time
   - Better UX than blank screen or spinner

2. **Layout Stability** 📐
   - No layout shift when content loads
   - Content pops into exact skeleton positions
   - Smoother visual experience

3. **Visual Feedback** 👁️
   - Users know something is loading
   - Clear indication of what content is coming
   - Reduces abandonment

---

## 📊 Loading States Comparison

### Before (Simple Loading Text)
```
❌ Blank screen with "Loading..."
❌ No indication of layout
❌ Abrupt content appearance
❌ Layout shift on load
```

### After (Skeleton Loaders)
```
✅ Immediate layout preview
✅ Smooth animations
✅ No layout shift
✅ Professional appearance
✅ Reduced perceived wait time
```

---

## 🎨 Customization

You can easily customize skeleton styles in `style.css`:

```css
/* Change animation speed */
.animate-pulse {
  animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Add shimmer effect */
.skeleton-shimmer {
  background: linear-gradient(
    90deg,
    rgba(229, 231, 235, 0) 0%,
    rgba(229, 231, 235, 0.8) 50%,
    rgba(229, 231, 235, 0) 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}
```

---

## 🔄 Usage Examples

### Creating Custom Skeletons

```vue
<template>
  <div class="custom-component">
    <SkeletonLoader width="40%" height="6" custom-class="mb-4" />
    <div class="flex gap-4">
      <SkeletonLoader :circle="true" height="16" />
      <div class="flex-1 space-y-2">
        <SkeletonLoader width="80%" height="4" />
        <SkeletonLoader width="60%" height="3" />
      </div>
    </div>
  </div>
</template>
```

### Using in New Components

1. Import the skeleton components
2. Show skeleton during loading state
3. Replace with actual content when loaded

```vue
<template>
  <div v-if="loading">
    <MyComponentSkeleton />
  </div>
  <div v-else>
    <MyComponent :data="data" />
  </div>
</template>
```

---

## 📝 Summary

✅ **5 Specialized Skeletons** created  
✅ **1 Reusable Base Component** for custom needs  
✅ **Pulse Animation** with smooth transitions  
✅ **Dark Mode** support  
✅ **Responsive** design  
✅ **Professional UX** improvement  

Your dashboard now provides an **excellent loading experience**! 🎉

