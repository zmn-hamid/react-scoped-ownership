import { RuleTester } from "eslint";
import scopedOwnershipRule from "../eslint/scoped-ownership.js";

const ruleTester = new RuleTester({
  languageOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
});

ruleTester.run("scoped-ownership", scopedOwnershipRule, {
  valid: [
    {
      filename: "src/main.tsx",
      code: 'import App from "./app/App";',
    },
    {
      filename: "src/app/App.tsx",
      code: `
        import { Home } from "@/components/Home/Home";
        import { CounterButton } from "@/components/Counter";
        import { Button } from "@/shared/ui/button";
      `,
    },
    {
      filename: "src/app/App.tsx",
      code: 'import { PublicSite } from "@/compositions/PublicSite";',
    },
    {
      filename: "src/compositions/PublicSite/PublicSite.tsx",
      code: `
        import { HomeRoute } from "./HomeRoute";
        import { PublicShell } from "./PublicShell";
      `,
    },
    {
      filename: "src/compositions/PublicSite/PublicShell/PublicShell.tsx",
      code: `
        import { Header } from "./Header";
        import { Footer } from "./Footer";
      `,
    },
    {
      filename: "src/compositions/PublicSite/HomeRoute/HomeRoute.tsx",
      code: 'import { Home } from "@/components/Home";',
    },
    {
      filename: "src/components/Home/Home.tsx",
      code: 'import { Header } from "@/@components/Header";',
    },
    {
      filename: "src/components/Book/Book.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
    },
    {
      filename: "src/components/Book/AuthorBooks/AuthorBooks.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
    },
    {
      filename: "src/components/Book/AuthorBooks/_ui/AuthorBooksUi.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
    },
    {
      filename: "src/components/Book/@SuggestedBooks/SuggestedBooks.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
    },
    {
      filename: "src/@components/Header/Header.tsx",
      code: 'import { Footer } from "@/@components/Footer";',
    },
    {
      filename: "src/components/Home/Home.tsx",
      code: `
        import { HeroSection } from "./HeroSection";
        import { HomeCards } from "./HomeCards";
        import { Book } from "@/entities/Book";
      `,
    },
    {
      filename: "src/components/Home/HeroSection/HeroSection.tsx",
      code: `
        import { Hero } from "./Hero";
        import { Button } from "@/shared/ui/button";
      `,
    },
    {
      filename: "src/components/Counter/Counter.tsx",
      code: 'import { Button } from "@/shared/ui/button";',
    },
    {
      filename: "src/components/Home/_ui/HomeUi.tsx",
      code: 'import { HeroSection } from "./HeroSection";',
    },
  ],
  invalid: [
    {
      filename: "src/components/Home/HeroSection/HeroSection.tsx",
      code: 'import { CounterButton } from "@/components/Counter";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Home/Home.tsx",
      code: 'import { CounterButton } from "@/components/Counter";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Counter/Counter.tsx",
      code: 'import { Home } from "@/components/Home/Home";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Home/HeroSection/Hero.tsx",
      code: 'import { homeStyles } from "@/components/Home/_ui/homeStyles";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Home/_ui/HomeUi.tsx",
      code: 'import { model } from "@/components/Home/HeroSection/_model/model";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/@components/Header/Header.tsx",
      code: 'import { Home } from "@/components/Home/Home";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Home/Home.tsx",
      code: 'import { PublicSite } from "@/compositions/PublicSite";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Book/AuthorBooks/SomeChildScope/file.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Book/OtherScope/SomeChildScope/Other.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Book/AuthorBooks/AuthorBooks.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow/_ui/BooksRow";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/components/Book/AuthorBooks/AuthorBooks.tsx",
      code: 'import { BookCard } from "@/components/Book/@BooksRow/BookCard";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/compositions/PublicSite/BookRoute/BookRoute.tsx",
      code: 'import { BooksRow } from "@/components/Book/@BooksRow";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
    {
      filename: "src/compositions/PublicSite/HomeRoute/HomeRoute.tsx",
      code: 'import { PublicShell } from "@/compositions/PublicSite/PublicShell";',
      errors: [{ messageId: "forbiddenDependency" }],
    },
  ],
});
