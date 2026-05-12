type Props = {
  params: Promise<{
    username: string
  }>
}

const Page = async ({ params }: Props) => {
  const { username } = await params

  const developer = {
    username,
    role: "Frontend Developer",
    bio: "Passionate developer building modern web apps with Next.js"
  }

  return (
    <div>
      <h1><strong>Name:</strong> {developer.username} developer</h1>
      <p><strong>Role:</strong> {developer.role}</p>
      <p><strong>Bio:</strong> {developer.bio}</p>
    </div>
  )
}

export default Page