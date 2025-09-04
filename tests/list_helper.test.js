const { test, describe } = require('node:test')
const assert = require('node:assert')
const {
  dummy,
  favoriteBlog,
  mostBlogs,
  mostLikes,
  totalLikes,
} = require('../utils/list_helper')

const listWithOneBlog = [
  {
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    likes: 5,
  },
]

const listWithManyBlogs = [
  { author: 'Robert C. Martin', likes: 5 },
  { author: 'Edsger W. Dijkstra', likes: 7 },
  { author: 'Robert C. Martin', likes: 10 },
  { author: 'Robert C. Martin', likes: 2 },
]

test('dummy returns one', () => {
  const result = dummy([])
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  test('when list has only one blog, equals the likes of that', () => {
    const result = totalLikes(listWithOneBlog)
    assert.strictEqual(result, 5)
  })

  test('when list has multiple blogs, equals sum of likes', () => {
    const result = totalLikes(listWithManyBlogs)
    assert.strictEqual(result, 24)
  })

  test('when list is empty, equals zero', () => {
    const result = totalLikes([])
    assert.strictEqual(result, 0)
  })
})

describe('favorite blog', () => {
  test('returns blog with most likes', () => {
    const result = favoriteBlog(listWithManyBlogs)
    assert.deepStrictEqual(result, listWithManyBlogs[2])
  })

  test('returns null when list is empty', () => {
    const result = favoriteBlog([])
    assert.strictEqual(result, null)
  })
})

describe('author with most blogs', () => {
  test('returns author with highest number of blogs', () => {
    const result = mostBlogs(listWithManyBlogs)
    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      blogs: 3,
    })
  })

  test('returns null for empty list', () => {
    const result = mostBlogs([])
    assert.strictEqual(result, null)
  })
})

describe('author with most likes', () => {
  test('returns author whose blogs have the most likes', () => {
    const result = mostLikes(listWithManyBlogs)
    assert.deepStrictEqual(result, {
      author: 'Robert C. Martin',
      likes: 17,
    })
  })

  test('returns null for empty list', () => {
    const result = mostLikes([])
    assert.strictEqual(result, null)
  })
})
