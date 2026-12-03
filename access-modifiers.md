# Access Modifiers in TypeScript OOP

## ভূমিকা

Object-Oriented Programming (OOP)-এ Class এবং Object খুবই গুরুত্বপূর্ণ বিষয়। TypeScript-এ Class তৈরি করার সময় অনেক ক্ষেত্রে আমরা চাই কিছু Property বা Method সবাই ব্যবহার করতে পারবে, আবার কিছু Property শুধু নির্দিষ্ট জায়গা থেকে Access করা যাবে। এই কাজ নিয়ন্ত্রণ করার জন্য Access Modifiers ব্যবহার করা হয়। TypeScript-এ প্রধানত public, private, protected এবং readonly ব্যবহার করা হয়।

### Public Modifier

public হলো সবচেয়ে সহজ Access Modifier। কোনো Property বা Method Public হলে Class-এর ভেতরে এবং বাইরে উভয় জায়গা থেকেই Access করা যায়। এটি Default Modifier।

```typescript
class Student {
  public name: string = "Rahim";
}

const student = new Student();
console.log(student.name);
```

এখানে Class-এর বাইরে থেকেও name Access করা যাচ্ছে।

### Private Modifier

private ব্যবহার করলে কোনো Property বা Method শুধু নিজের Class-এর ভেতরে Access করা যায়। Class-এর বাইরে থেকে সরাসরি Access করা সম্ভব নয়।

```typescript
class BankAccount {
  private balance: number = 5000;

  public showBalance() {
    console.log(this.balance);
  }
}

const account = new BankAccount();
account.showBalance();
// account.balance; // Error
```

এখানে balance Private হওয়ায় বাইরে থেকে সরাসরি Access করা যাচ্ছে না। Banking Application-এ Balance-এর মতো গুরুত্বপূর্ণ তথ্য নিয়ন্ত্রণে রাখতে এটি কাজে লাগে। তবে TypeScript-এর private মূলত Compile Time-এ Restriction দেয়, JavaScript-এর Native #private-এর মতো Runtime Privacy দেয় না।

### Protected Modifier

protected অনেকটা Private-এর মতো, তবে এর একটি বাড়তি সুবিধা আছে। নিজের Class ছাড়াও Child Class থেকে Protected Property Access করা যায়। কিন্তু Class-এর বাইরে থেকে Access করা যায় না।

```typescript
class Person {
  protected name: string = "Rahim";
}

class Student extends Person {
  showName() {
    console.log(this.name);
  }
}

const student = new Student();
student.showName();
```

এখানে Student হলো Person-এর Child Class। তাই Student Class-এর ভেতরে name ব্যবহার করা যাচ্ছে।

### Readonly Modifier

readonly ব্যবহার করলে কোনো Property একবার Initialize করার পর সাধারণভাবে পরিবর্তন করা যায় না। এটি Constructor-এর ভেতরেও Initialize করা যায়।

```typescript
class User {
  readonly userId: number;

  constructor(id: number) {
    this.userId = id;
  }
}

const user = new User(101);
console.log(user.userId);
// user.userId = 202; // Error
```

User ID বা Product ID-এর মতো তথ্য পরিবর্তন হওয়া উচিত নয়, এমন ক্ষেত্রে Readonly ব্যবহার করা যায়।

## উপসংহার

Access Modifiers ব্যবহার করলে Class-এর কোন Property বা Method কোথা থেকে ব্যবহার করা যাবে, তা নিয়ন্ত্রণ করা যায়। public সবাই ব্যবহার করতে পারে, private শুধু নিজের Class-এর ভেতরে ব্যবহার করা যায়, protected Parent এবং Child Class-এ ব্যবহার করা যায় এবং readonly Property পরিবর্তন করা থেকে বিরত রাখে। আমার কাছে মনে হয়, এগুলো ভালোভাবে বুঝতে পারলে OOP-এর Code লেখা অনেক সহজ হবে এবং Code আরও গোছানো রাখা যাবে।
