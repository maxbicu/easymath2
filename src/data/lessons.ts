import { Lesson, Question } from '../types';

export const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Numbers 1-10',
    description: 'Learn to count from 1 to 10 with fun examples!',
    videoUrl: '/videos/lesson1.mp4',
    duration: '5:30',
    isFree: true,
    price: 0,
    thumbnail: '/images/lesson1-thumb.jpg',
    quiz: {
      id: 1,
      lessonId: 1,
      questions: [
        {
          id: 1,
          question: 'How many apples are there? 🍎🍎🍎',
          options: ['2', '3', '4', '5'],
          correctAnswer: 1,
          explanation: 'Count the apples: 1, 2, 3. There are 3 apples!',
          hint: 'Count each apple one by one'
        },
        {
          id: 2,
          question: 'What comes after 7?',
          options: ['6', '8', '9', '10'],
          correctAnswer: 1,
          explanation: 'When counting: 1, 2, 3, 4, 5, 6, 7, 8. So 8 comes after 7!'
        },
        {
          id: 3,
          question: 'Which number is the smallest?',
          options: ['5', '2', '8', '9'],
          correctAnswer: 1,
          explanation: '2 is the smallest number among these options.'
        }
      ]
    }
  },
  {
    id: 2,
    title: 'Simple Addition',
    description: 'Learn to add numbers together!',
    videoUrl: '/videos/lesson2.mp4',
    duration: '6:15',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson2-thumb.jpg',
    quiz: {
      id: 2,
      lessonId: 2,
      questions: [
        {
          id: 4,
          question: 'What is 2 + 3?',
          options: ['4', '5', '6', '7'],
          correctAnswer: 1,
          explanation: 'When you add 2 + 3, you get 5. Think of it as 2 fingers plus 3 more fingers!'
        },
        {
          id: 5,
          question: 'If you have 1 toy and get 4 more, how many toys do you have?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 2,
          explanation: '1 + 4 = 5 toys in total!'
        },
        {
          id: 6,
          question: 'What is 0 + 7?',
          options: ['0', '7', '8', '14'],
          correctAnswer: 1,
          explanation: 'When you add 0 to any number, you get the same number. So 0 + 7 = 7!'
        }
      ]
    }
  },
  {
    id: 3,
    title: 'Simple Subtraction',
    description: 'Learn to subtract numbers!',
    videoUrl: '/videos/lesson3.mp4',
    duration: '6:45',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson3-thumb.jpg',
    quiz: {
      id: 3,
      lessonId: 3,
      questions: [
        {
          id: 7,
          question: 'What is 5 - 2?',
          options: ['2', '3', '4', '7'],
          correctAnswer: 1,
          explanation: 'Start with 5 and take away 2: 5 - 2 = 3'
        },
        {
          id: 8,
          question: 'You have 8 candies and eat 3. How many are left?',
          options: ['5', '6', '11', '3'],
          correctAnswer: 0,
          explanation: '8 - 3 = 5 candies left!'
        },
        {
          id: 9,
          question: 'What is 10 - 10?',
          options: ['10', '20', '0', '1'],
          correctAnswer: 2,
          explanation: 'When you subtract a number from itself, you always get 0!'
        }
      ]
    }
  },
  {
    id: 4,
    title: 'Shapes and Colors',
    description: 'Identify different shapes and colors!',
    videoUrl: '/videos/lesson4.mp4',
    duration: '7:20',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson4-thumb.jpg',
    quiz: {
      id: 4,
      lessonId: 4,
      questions: [
        {
          id: 10,
          question: 'How many sides does a triangle have?',
          options: ['2', '3', '4', '5'],
          correctAnswer: 1,
          explanation: 'A triangle has 3 sides and 3 corners!'
        },
        {
          id: 11,
          question: 'What shape is a ball?',
          options: ['Square', 'Triangle', 'Circle', 'Rectangle'],
          correctAnswer: 2,
          explanation: 'A ball is round like a circle!'
        },
        {
          id: 12,
          question: 'How many sides does a rectangle have?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 1,
          explanation: 'A rectangle has 4 sides: 2 long sides and 2 short sides.'
        }
      ]
    }
  },
  {
    id: 5,
    title: 'Comparing Numbers',
    description: 'Learn which numbers are bigger or smaller!',
    videoUrl: '/videos/lesson5.mp4',
    duration: '5:50',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson5-thumb.jpg',
    quiz: {
      id: 5,
      lessonId: 5,
      questions: [
        {
          id: 13,
          question: 'Which number is bigger: 7 or 4?',
          options: ['7', '4', 'They are equal', 'Cannot tell'],
          correctAnswer: 0,
          explanation: '7 is bigger than 4. When counting, 7 comes after 4!'
        },
        {
          id: 14,
          question: 'Which number is smaller: 9 or 6?',
          options: ['9', '6', 'They are equal', 'Cannot tell'],
          correctAnswer: 1,
          explanation: '6 is smaller than 9. 6 comes before 9 when counting!'
        },
        {
          id: 15,
          question: 'Put these numbers in order from smallest to biggest: 3, 8, 1',
          options: ['3, 8, 1', '1, 3, 8', '8, 3, 1', '1, 8, 3'],
          correctAnswer: 1,
          explanation: 'From smallest to biggest: 1, 3, 8'
        }
      ]
    }
  },
  {
    id: 6,
    title: 'Patterns',
    description: 'Discover and create fun patterns!',
    videoUrl: '/videos/lesson6.mp4',
    duration: '6:30',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson6-thumb.jpg',
    quiz: {
      id: 6,
      lessonId: 6,
      questions: [
        {
          id: 16,
          question: 'What comes next in this pattern: 🔴🔵🔴🔵🔴___?',
          options: ['🔴', '🔵', '🟡', '🟢'],
          correctAnswer: 1,
          explanation: 'The pattern alternates between red and blue, so blue comes next!'
        },
        {
          id: 17,
          question: 'Complete the number pattern: 2, 4, 6, 8, ___',
          options: ['9', '10', '11', '12'],
          correctAnswer: 1,
          explanation: 'This pattern adds 2 each time: 2, 4, 6, 8, 10'
        },
        {
          id: 18,
          question: 'What shape comes next: ⭐🔺⭐🔺⭐___?',
          options: ['⭐', '🔺', '🔴', '🔵'],
          correctAnswer: 1,
          explanation: 'The pattern alternates star, triangle, so triangle comes next!'
        }
      ]
    }
  },
  {
    id: 7,
    title: 'Time and Clock',
    description: 'Learn to read time on a clock!',
    videoUrl: '/videos/lesson7.mp4',
    duration: '8:15',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson7-thumb.jpg',
    quiz: {
      id: 7,
      lessonId: 7,
      questions: [
        {
          id: 19,
          question: 'How many hours are in a day?',
          options: ['12', '24', '60', '100'],
          correctAnswer: 1,
          explanation: 'There are 24 hours in one full day and night!'
        },
        {
          id: 20,
          question: 'How many minutes are in an hour?',
          options: ['30', '45', '60', '100'],
          correctAnswer: 2,
          explanation: 'There are 60 minutes in one hour!'
        },
        {
          id: 21,
          question: 'When the big hand points to 12 and small hand points to 3, what time is it?',
          options: ['12:03', '3:00', '3:12', '12:30'],
          correctAnswer: 1,
          explanation: 'When the small hand points to 3 and big hand to 12, it is 3 o\'clock!'
        }
      ]
    }
  },
  {
    id: 8,
    title: 'Money and Coins',
    description: 'Learn about different coins and their values!',
    videoUrl: '/videos/lesson8.mp4',
    duration: '7:45',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson8-thumb.jpg',
    quiz: {
      id: 8,
      lessonId: 8,
      questions: [
        {
          id: 22,
          question: 'How many 1 MDL coins make 5 MDL?',
          options: ['3', '4', '5', '6'],
          correctAnswer: 2,
          explanation: 'You need 5 coins of 1 MDL each to make 5 MDL total!'
        },
        {
          id: 23,
          question: 'If you have 3 MDL and buy something for 1 MDL, how much money do you have left?',
          options: ['1 MDL', '2 MDL', '3 MDL', '4 MDL'],
          correctAnswer: 1,
          explanation: '3 MDL - 1 MDL = 2 MDL left!'
        },
        {
          id: 24,
          question: 'What is more: 10 MDL or 5 MDL?',
          options: ['10 MDL', '5 MDL', 'They are the same', 'Cannot tell'],
          correctAnswer: 0,
          explanation: '10 MDL is more money than 5 MDL!'
        }
      ]
    }
  },
  {
    id: 9,
    title: 'Measurement',
    description: 'Learn about length, weight, and size!',
    videoUrl: '/videos/lesson9.mp4',
    duration: '6:55',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson9-thumb.jpg',
    quiz: {
      id: 9,
      lessonId: 9,
      questions: [
        {
          id: 25,
          question: 'Which is longer: a pencil or a ruler?',
          options: ['Pencil', 'Ruler', 'They are the same', 'Cannot tell'],
          correctAnswer: 1,
          explanation: 'A ruler is usually longer than a pencil!'
        },
        {
          id: 26,
          question: 'Which is heavier: an elephant or a mouse?',
          options: ['Elephant', 'Mouse', 'They are the same', 'Cannot tell'],
          correctAnswer: 0,
          explanation: 'An elephant is much heavier than a mouse!'
        },
        {
          id: 27,
          question: 'How many centimeters are in a meter?',
          options: ['10', '50', '100', '1000'],
          correctAnswer: 2,
          explanation: 'There are 100 centimeters in 1 meter!'
        }
      ]
    }
  },
  {
    id: 10,
    title: 'Problem Solving',
    description: 'Use all your math skills to solve fun problems!',
    videoUrl: '/videos/lesson10.mp4',
    duration: '9:30',
    isFree: false,
    price: 50,
    thumbnail: '/images/lesson10-thumb.jpg',
    quiz: {
      id: 10,
      lessonId: 10,
      questions: [
        {
          id: 28,
          question: 'Sarah has 3 red balloons and 4 blue balloons. How many balloons does she have in total?',
          options: ['6', '7', '8', '1'],
          correctAnswer: 1,
          explanation: '3 red balloons + 4 blue balloons = 7 balloons total!'
        },
        {
          id: 29,
          question: 'A box has 12 cookies. If 5 cookies are eaten, how many are left?',
          options: ['5', '6', '7', '17'],
          correctAnswer: 2,
          explanation: '12 cookies - 5 eaten = 7 cookies left in the box!'
        },
        {
          id: 30,
          question: 'Tom wants to buy a toy that costs 8 MDL. He has 5 MDL. How much more money does he need?',
          options: ['2 MDL', '3 MDL', '4 MDL', '13 MDL'],
          correctAnswer: 1,
          explanation: 'Tom needs 8 MDL - 5 MDL = 3 MDL more to buy the toy!'
        }
      ]
    }
  }
];