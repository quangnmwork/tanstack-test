export const fetchPosts = async (postsId: string) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${postsId}`)
    const data = await response.json()
    return  {
        userId: data.userId,
        id: data.id,
        title: data.title,
        completed: data.completed,
    }
}