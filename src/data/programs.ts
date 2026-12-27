/** Small, valid programs typed out on the 3D monitor. */
export type LanguageId = "c" | "cpp" | "java";

export const programs: Record<LanguageId, { label: string; file: string; run: string; code: string; output: string[] }> = {
  c: {
    label: "C",
    file: "anil.c",
    run: "gcc anil.c -o anil && ./anil",
    code: `#include <stdio.h>

int main(void) {
  const char *name = "Anil";
  int year = 2;

  printf("Hi, I'm %s.\\n", name);
  printf("B.Tech CSE, year %d\\n", year);
  return 0;
}`,
    output: ["Hi, I'm Anil.", "B.Tech CSE, year 2"],
  },
  cpp: {
    label: "C++",
    file: "anil.cpp",
    run: "g++ anil.cpp -o anil && ./anil",
    code: `#include <iostream>
#include <string>
#include <vector>

int main() {
  std::vector<std::string> next {
    "backend", "DSA", "projects"
  };
  for (auto &topic : next)
    std::cout << "learn " << topic << "\\n";
}`,
    output: ["learn backend", "learn DSA", "learn projects"],
  },
  java: {
    label: "Java",
    file: "Anil.java",
    run: "javac Anil.java && java Anil",
    code: `public class Anil {
  static String goal() {
    return "software engineer";
  }

  public static void main(String[] a) {
    System.out.println("Goal: " + goal());
  }
}`,
    output: ["Goal: software engineer"],
  },
};

export const languageOrder: LanguageId[] = ["c", "cpp", "java"];
