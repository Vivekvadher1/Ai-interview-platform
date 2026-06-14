const buildWrappedCode = (language, code, functionName, testInput) => {
  const formattedInput = JSON.stringify(testInput);

  switch (language) {
    case "Python":
      return `
${code}

result = ${functionName}(${formattedInput})
print(result)
`;

    case "JavaScript":
    case "TypeScript":
      return `
${code}

const result = ${functionName}(${formattedInput});
console.log(result);
`;

    case "Java": {
      let javaInput = testInput;
      // Convert [1,2,3] -> new int[]{1,2,3}
      if (
        typeof testInput === "string" &&
        testInput.startsWith("[") &&
        testInput.endsWith("]")
      ) {
        const values = testInput.slice(1, -1);

        javaInput = `new int[]{${values}}`;
      }

      return `
      public class Main {
${code}

    public static void main(String[] args) {

        System.out.println(
            ${functionName}(${javaInput})
        );
    }
}
`;
    }

    default:
      throw new Error(`Unsupported language: ${language}`);
  }
};

module.exports = { buildWrappedCode };
