const buildWrappedCode = (language, code, functionName, testInput) => {
  const formattedInput =
    typeof testInput === "string"
      ? testInput
      : JSON.stringify(testInput);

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
      let javaInput = formattedInput;

      if (
        typeof formattedInput === "string" &&
        formattedInput.startsWith("[") &&
        formattedInput.endsWith("]")
      ) {
        const values = formattedInput.slice(1, -1);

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
      throw new Error(`Unsupported language: \${language}`);
  }
};

module.exports = { buildWrappedCode };