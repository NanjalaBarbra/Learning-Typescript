// Interface defining the contract for a Student object
// In TypeScript, interfaces specify the shape (properties and methods) that implementing classes must have
// Unlike Python, this is enforced at compile time, not runtime
interface StudentInterface {
  // Properties with types: name is a string, id is a number
  // In Python, you'd just define these in __init__, with no type declarations
  name: string;
  id: number;

  // Method signatures: no implementation here, just the contract
  // Python doesn't have this; methods are defined directly in classes
  addGrade(grade: number): void;
  getAverageGrade(): number;
}

// Class implementing the interface
// In TypeScript, classes are blueprints with properties, constructors, and methods
// Access modifiers (public, private, protected) control visibility, unlike Python's name mangling (_)
class Student implements StudentInterface {
  // Public properties: accessible from outside the class
  // In Python, all attributes are public by default; TypeScript requires explicit declaration
  public name: string;
  public id: number;

  // Private property: only accessible within this class
  // In Python, use _ for convention; TypeScript enforces it
  private grades: number[];

  // Constructor: initializes the object
  // Similar to Python's __init__, but with type annotations for parameters
  constructor(name: string, id: number) {
    this.name = name;
    this.id = id;
    this.grades = []; // Initialize empty array
  }

  // Method implementing the interface
  // TypeScript requires matching the interface signature exactly
  public addGrade(grade: number): void {
    // In Python, no type checks; TypeScript catches invalid types at compile time
    if (grade < 0 || grade > 100) {
      throw new Error("Grade must be between 0 and 100");
    }
    this.grades.push(grade);
  }

  // Another method from the interface
  public getAverageGrade(): number {
    if (this.grades.length === 0) return 0;
    const sum = this.grades.reduce((a, b) => a + b, 0);
    return sum / this.grades.length;
  }

  // Additional method not in interface: classes can have extra methods
  public getInfo(): string {
    return `Student: ${this.name}, ID: ${this.id}, Average Grade: ${this.getAverageGrade()}`;
  }
}

// Usage example
const student = new Student("Alice", 12345);
student.addGrade(85);
student.addGrade(90);
console.log(student.getInfo()); // Output: Student: Alice, ID: 12345, Average Grade: 87.5

// Trying to access private property directly would cause a compile error
// student.grades.push(95); // Error: Property 'grades' is private

// Export for potential use in other files
export { Student, StudentInterface };