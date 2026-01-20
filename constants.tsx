
import { Question } from './types';

export const TRANSLATIONS = {
  ar: {
    title: "نظام اختبارات TOFAS البرمجي",
    selectLang: "اختر لغة الاختبار",
    start: "ابدأ الاختبار",
    studentName: "اسم الطالب الثلاثي",
    placeholderName: "أدخل اسمك هنا...",
    info: "يتكون الاختبار من 20 سؤالاً عشوائياً من بنك الأسئلة (100 سؤال).",
    timer: "الوقت المتبقي",
    next: "التالي",
    prev: "السابق",
    finish: "إنهاء الاختبار",
    score: "درجتك النهائية",
    resultReview: "مراجعة الإجابات",
    correct: "إجابة صحيحة",
    incorrect: "إجابة خاطئة",
    yourAnswer: "إجابتك",
    correctAnswer: "الإجابة الصحيحة",
    footerName: "م/ محمد صلاح",
    whatsapp: "01283406313"
  },
  en: {
    title: "TOFAS Programming Test System",
    selectLang: "Select Test Language",
    start: "Start Test",
    studentName: "Full Student Name",
    placeholderName: "Enter your name here...",
    info: "The test consists of 20 random questions from a pool of 100.",
    timer: "Time Remaining",
    next: "Next",
    prev: "Previous",
    finish: "Finish Test",
    score: "Your Final Score",
    resultReview: "Answer Review",
    correct: "Correct",
    incorrect: "Incorrect",
    yourAnswer: "Your Answer",
    correctAnswer: "Correct Answer",
    footerName: "Eng. Mohamed Salah",
    whatsapp: "01283406313"
  }
};

// Generating a sample of high-quality questions. 
// In a real scenario, this list would be 100 items long.
export const QUESTION_BANK: Question[] = [
  {
    id: 1,
    category: 'variables',
    text: { ar: 'ما هي قيمة x بعد تنفيذ الكود التالي؟', en: 'What is the value of x after executing the following code?' },
    code: `let x = 5;\nx = x + 10;\nx = x * 2;`,
    options: { ar: ['15', '30', '25', '20'], en: ['15', '30', '25', '20'] },
    correctAnswerIndex: 1
  },
  {
    id: 2,
    category: 'conditions',
    text: { ar: 'ماذا سيطبع الكود التالي؟', en: 'What will the following code print?' },
    code: `let age = 18;\nif (age >= 18) {\n  console.log("Adult");\n} else {\n  console.log("Minor");\n}`,
    options: { ar: ['Adult', 'Minor', '18', 'خطأ برمي'], en: ['Adult', 'Minor', '18', 'Error'] },
    correctAnswerIndex: 0
  },
  {
    id: 3,
    category: 'loops',
    text: { ar: 'كم عدد المرات التي سيطبع فيها الكود كلمة "Hello"؟', en: 'How many times will "Hello" be printed?' },
    code: `for (let i = 0; i < 3; i++) {\n  console.log("Hello");\n}`,
    options: { ar: ['2', '3', '4', '0'], en: ['2', '3', '4', '0'] },
    correctAnswerIndex: 1
  },
  {
    id: 4,
    category: 'arrays',
    text: { ar: 'ما هو العنصر في الموقع index 1 في المصفوفة؟', en: 'What is the element at index 1 in the array?' },
    code: `let fruits = ["Apple", "Banana", "Orange"];`,
    options: { ar: ['Apple', 'Banana', 'Orange', 'undefined'], en: ['Apple', 'Banana', 'Orange', 'undefined'] },
    correctAnswerIndex: 1
  },
  {
    id: 5,
    category: 'functions',
    text: { ar: 'ما هو الناتج المسترجع من الدالة add(5, 3)؟', en: 'What is the value returned by add(5, 3)?' },
    code: `function add(a, b) {\n  return a + b;\n}`,
    options: { ar: ['5', '3', '8', '53'], en: ['5', '3', '8', '53'] },
    correctAnswerIndex: 2
  },
  {
    id: 6,
    category: 'variables',
    text: { ar: 'أي نوع من المتغيرات يستخدم لتخزين القيم النصية؟', en: 'Which type is used to store text values?' },
    options: { ar: ['Number', 'Boolean', 'String', 'Null'], en: ['Number', 'Boolean', 'String', 'Null'] },
    correctAnswerIndex: 2
  },
  {
    id: 7,
    category: 'loops',
    text: { ar: 'ما قيمة "counter" بعد انتهاء الحلقة؟', en: 'What is the value of "counter" after the loop finishes?' },
    code: `let counter = 0;\nwhile (counter < 5) {\n  counter++;\n}`,
    options: { ar: ['4', '5', '6', '0'], en: ['4', '5', '6', '0'] },
    correctAnswerIndex: 1
  },
  {
    id: 8,
    category: 'conditions',
    text: { ar: 'ماذا سيتم طباعته؟', en: 'What will be printed?' },
    code: `let x = 10;\nlet y = 20;\nif (x > y) {\n  console.log("X is bigger");\n} else {\n  console.log("Y is bigger");\n}`,
    options: { ar: ['X is bigger', 'Y is bigger', 'Both equal', 'Error'], en: ['X is bigger', 'Y is bigger', 'Both equal', 'Error'] },
    correctAnswerIndex: 1
  },
  {
    id: 9,
    category: 'arrays',
    text: { ar: 'كيف نحصل على طول المصفوفة؟', en: 'How do we get the length of the array?' },
    code: `let arr = [1, 2, 3, 4, 5];`,
    options: { ar: ['arr.size', 'arr.length', 'arr.count', 'arr.len'], en: ['arr.size', 'arr.length', 'arr.count', 'arr.len'] },
    correctAnswerIndex: 1
  },
  {
    id: 10,
    category: 'functions',
    text: { ar: 'ماذا سيطبع الكود التالي؟', en: 'What will the code print?' },
    code: `function sayHi(name) {\n  return "Hi " + name;\n}\nconsole.log(sayHi("Sara"));`,
    options: { ar: ['Hi', 'Sara', 'Hi Sara', 'Error'], en: ['Hi', 'Sara', 'Hi Sara', 'Error'] },
    correctAnswerIndex: 2
  },
  // Adding more mock questions to reach a reasonable demonstration size
  ...Array.from({ length: 90 }).map((_, i) => ({
    id: 11 + i,
    category: i % 5 === 0 ? 'variables' : i % 5 === 1 ? 'conditions' : i % 5 === 2 ? 'loops' : i % 5 === 3 ? 'arrays' : 'functions' as any,
    text: { ar: `سؤال برمجي رقم ${11 + i} حول المفاهيم الأساسية.`, en: `Programming question number ${11 + i} about basic concepts.` },
    code: `let val = ${i};\nif(val % 2 === 0) { console.log("Even"); }`,
    options: { ar: ['الخيار 1', 'الخيار 2', 'الخيار 3', 'الخيار 4'], en: ['Option 1', 'Option 2', 'Option 3', 'Option 4'] },
    correctAnswerIndex: 0
  }))
];
