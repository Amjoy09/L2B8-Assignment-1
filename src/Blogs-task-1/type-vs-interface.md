# Type vs Interface in TypeScript

## ভূমিকা

TypeScript-এ কাজ করার সময় আমরা অনেক সময় Object-এর Structure নির্ধারণ করার প্রয়োজন অনুভব করি। যেমন, একটি User-এর name, email এবং age কী ধরনের Data হবে, তা আগে থেকে নির্ধারণ করা। এই কাজের জন্য TypeScript-এ type এবং interface ব্যবহার করা হয়। শুরুতে দুটিকে প্রায় একই মনে হলেও এদের মধ্যে কিছু পার্থক্য রয়েছে।

## Type Alias কী?

type ব্যবহার করে আমরা নিজের প্রয়োজন অনুযায়ী নতুন একটি Type তৈরি করতে পারি। যেমন, একটি Blood Donation Application-এ Donor-এর তথ্য সংরক্ষণের জন্য নিচের মতো Type তৈরি করা যায়।

```typescript
type Donor = {
  name: string;
  email: string;
  age: number;
  bloodGroup: string;
};

const donor: Donor = {
  name: "Rahim",
  email: "rahim@gmail.com",
  age: 25,
  bloodGroup: "A+",
};
```

এখানে আমরা বলে দিয়েছি কোন Property-তে কী ধরনের Value থাকবে। ফলে ভুল করে age-এর জায়গায় String দিলে TypeScript Error দেখাবে।

## Interface কী?

interface দিয়েও Object-এর Structure নির্ধারণ করা যায়। আগের উদাহরণটি Interface দিয়ে লিখলে এমন হবে:

```typescript
interface Donor {
  name: string;
  email: string;
  age: number;
  bloodGroup: string;
}
```

দেখতে প্রায় একই রকম। তবে Interface-এর একটি বিশেষ সুবিধা হলো Declaration Merging। একই নামে একাধিক Interface তৈরি করলে TypeScript সেগুলোকে একসঙ্গে Merge করে।

```typescript
interface User {
  name: string;
}

interface User {
  age: number;
}

const user: User = {
  name: "Rahim",
  age: 25,
};
```

অন্যদিকে, একই নামে একাধিক type Declare করলে Error হবে।

## Type এবং Interface-এর গুরুত্বপূর্ণ পার্থক্য

type ব্যবহার করে Union এবং Intersection Type তৈরি করা যায়। যেমন, একজন User Email অথবা Google দিয়ে Login করতে পারবে:

```typescript
type LoginMethod = "email" | "google" | "facebook";
```

এখানে | ব্যবহার করে কয়েকটি সম্ভাব্য Value নির্ধারণ করা হয়েছে। Interface দিয়ে সরাসরি এভাবে Union Type তৈরি করা যায় না।

আবার Interface-এর ক্ষেত্রে extends ব্যবহার করে অন্য Interface-এর Property নেওয়া যায়।

```typescript
interface Person {
  name: string;
}

interface Employee extends Person {
  employeeId: number;
}
```

Type-এর ক্ষেত্রে একই ধরনের কাজ Intersection Operator & দিয়ে করা যায়।

## কখন কোনটি ব্যবহার করব?

আমার মতে, সাধারণ Object-এর Structure তৈরি করতে interface ব্যবহার করা ভালো। অন্যদিকে Union, Intersection বা Primitive Type তৈরি করতে type বেশি সুবিধাজনক। তবে অনেক ক্ষেত্রে দুটিই একই কাজ করতে পারে। তাই প্রয়োজন অনুযায়ী যেকোনোটি ব্যবহার করা যায়।

## উপসংহার

Type এবং Interface দুটিই TypeScript-এ Type Safety নিশ্চিত করতে সাহায্য করে। এদের মধ্যে কিছু পার্থক্য থাকলেও দুটিই গুরুত্বপূর্ণ। আমি মনে করি, কখন কোনটি ব্যবহার করতে হবে তা বুঝতে পারলে TypeScript-এর Code আরও সহজে এবং সুন্দরভাবে লেখা সম্ভব।
