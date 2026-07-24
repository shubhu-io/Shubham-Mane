export interface Post {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  readingTime: number
  content: string
}

export const posts: Post[] = [
  {
    slug: 'devops-with-terraform-and-aws',
    title: 'DevOps with Terraform & AWS: IaC Best Practices',
    description: 'A comprehensive guide to Infrastructure as Code using Terraform on AWS — from project structure to remote state management.',
    date: '2024-07-15',
    tags: ['DevOps', 'Terraform', 'AWS', 'IaC'],
    readingTime: 10,
    content: `Infrastructure as Code (IaC) transforms how we manage cloud resources. Here's how to build a production-ready Terraform workflow on AWS.

## Project Structure

Organize Terraform code into modular, reusable components. Each module encapsulates a logical resource group like networking, compute, or storage.

\`\`\`
modules/
├── networking/
│   ├── main.tf
│   ├── variables.tf
│   └── outputs.tf
├── compute/
├── storage/
└── database/
\`\`\`

## Remote State Management

Store state files in S3 with DynamoDB locking to enable team collaboration and prevent state corruption.

\`\`\`hcl
terraform {
  backend "s3" {
    bucket         = "my-terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}
\`\`\`

## Best Practices

Use variables for configuration, outputs for exposing resource attributes, and workspaces for managing multiple environments like dev, staging, and production. Always pin provider versions and use terraform plan in CI/CD pipelines.`,
  },
  {
    slug: 'building-scalable-react-apps',
    title: 'Building Scalable React Applications',
    description: 'Best practices for structuring large-scale React applications with TypeScript.',
    date: '2024-03-15',
    tags: ['React', 'TypeScript', 'Architecture'],
    readingTime: 8,
    content: `When building React applications that need to scale, architecture decisions matter more than ever. In this post, we'll explore proven patterns and practices that help maintain code quality as your application grows.

## Component Architecture

Start with a clear component hierarchy. Separate concerns between container and presentational components, and use custom hooks to encapsulate business logic.

\`\`\`tsx
// Custom hook for data fetching
function useUserData(userId: string) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUser(userId).then((data) => {
      setUser(data)
      setLoading(false)
    })
  }, [userId])

  return { user, loading }
}
\`\`\`

## State Management

Choose the right tool for the job. Sometimes React's built-in useState and useReducer are enough.

## TypeScript Integration

Leverage TypeScript to catch errors early. Use generics for reusable components and strict typing for your state management.

## Performance Optimization

Implement code splitting with React.lazy and Suspense. Use React.memo for expensive components and virtualization for long lists.`,
  },
  {
    slug: 'tailwind-css-tips',
    title: 'Tailwind CSS Tips & Tricks',
    description: 'Advanced Tailwind CSS patterns to improve your workflow and build better UIs.',
    date: '2024-02-20',
    tags: ['CSS', 'Tailwind', 'Design'],
    readingTime: 6,
    content: `Tailwind CSS has revolutionized how we write styles for the web. Here are some advanced tips to level up your Tailwind game.

## Custom Configurations

Extend the default theme in tailwind.config.js to match your design system. Create consistent spacing, colors, and typography scales.

\`\`\`js
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          500: '#3b82f6',
        },
      },
    },
  },
}
\`\`\`

## Component Patterns

Use the @apply directive sparingly. Instead, create reusable component classes.

## Responsive Design

Master Tailwind's responsive prefixes. Start with mobile-first designs and progressively enhance for larger screens.`,
  },
  {
    slug: 'github-actions-ci-cd',
    title: 'GitHub Actions for CI/CD',
    description: 'Setting up automated deployment pipelines with GitHub Actions.',
    date: '2024-01-10',
    tags: ['DevOps', 'GitHub', 'CI/CD'],
    readingTime: 10,
    content: `GitHub Actions provides powerful CI/CD capabilities right inside your repository.

## Workflow Structure

Define your workflows in .github/workflows/. Each workflow can have multiple jobs.

## Key Components

Understand actions, runners, and events. Use matrix builds and cache dependencies.

## Best Practices

Use secrets for sensitive data, pin action versions, and always test your workflows locally.`,
  },
  {
    slug: 'typescript-advanced-patterns',
    title: 'Advanced TypeScript Patterns',
    description: 'Deep dive into advanced TypeScript patterns for better type safety.',
    date: '2023-12-05',
    tags: ['TypeScript', 'JavaScript', 'Patterns'],
    readingTime: 12,
    content: `TypeScript offers powerful type system features.

## Conditional Types

Use conditional types to create type relationships.

\`\`\`ts
type IsString<T> = T extends string ? true : false
\`\`\`

## Template Literal Types

Create precise type definitions for string-based APIs.

## Mapped Types

Transform existing types into new ones using mapped types.`,
  },
]

export const postMap: Record<string, Post> = {}
for (const post of posts) {
  postMap[post.slug] = post
}
