import mongoose from 'mongoose'
import { describe, expect, test, beforeEach } from '@jest/globals'
import {
  createPost,
  listAllPosts,
  listPostsByTag,
  listPostsByAuthor,
  getPostById,
  updatePost,
  deletePost,
} from '../services/post.js'
import { Post } from '../db/model.js'

describe('creating posts', () => {
  test('with all parameters should succeed', async () => {
    const post = {
      title: 'Hello Mongoose!',
      author: 'Daniel Bugl',
      contents: 'This post is stored in a MongoDB database using Mongoose.',
      tags: ['mongoose', 'mongodb'],
    }
    const createdPost = await createPost(post)
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId)
    const foundPost = await Post.findById(createdPost._id)
    expect(foundPost).toEqual(expect.objectContaining(post))
    expect(foundPost.createdAt).toBeInstanceOf(Date)
    expect(foundPost.updatedAt).toBeInstanceOf(Date)
  })

  test('without title should fail', async () => {
    const post = {
      author: 'Daniel Bugl',
      contents: 'Post with no title',
      tags: ['empty'],
    }
    try {
      await createPost(post)
    } catch (err) {
      expect(err).toBeInstanceOf(mongoose.Error.ValidationError)
      expect(err.message).toContain('`title` is required')
    }
  })

  test('with minimal parameters, should succeed', async () => {
    const post = {
      title: 'Only a title',
    }
    const createdPost = await createPost(post)
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId)
  })
})

let createdSamplePosts = []
beforeEach(async () => {
  await Post.deleteMany({})
  createdSamplePosts = []
  for (const post of samplePosts) {
    const createdPost = new Post(post)
    createdSamplePosts.push(await createdPost.save())
  }
})

describe('listing posts', () => {
  test('all posts will be retured, should succeed', async () => {
    const posts = await listAllPosts()
    expect(posts.length).toEqual(createdSamplePosts.length)
  })
  test('posts will be returned in sorting order, should succeed', async () => {
    const posts = await listAllPosts()
    const sortedSamplePosts = createdSamplePosts.sort(
      (a, b) => b.createdAt - a.createdAt,
    )
    expect(posts.map((post) => post.createdAt)).toEqual(
      sortedSamplePosts.map((post) => post.createdAt),
    )
  })

  test('posts will be returned in sorted order by title, should succeed', async () => {
    const posts = await listAllPosts({
      sortBy: 'title',
      sortOrder: 'descending',
    })
    const sortedSamplePosts = createdSamplePosts.sort((a, b) =>
      b.title.localeCompare(a.title),
    )
    expect(posts.map((post) => post.title)).toEqual(
      sortedSamplePosts.map((post) => post.title),
    )
  })

  test('posts will be filtered by author, should succeed', async () => {
    const posts = await listPostsByAuthor('Daniel Bugl')
    expect(posts.length).toEqual(3)
  })

  test('posts will be filtered by tag, should succeed', async () => {
    const posts = await listPostsByTag('react')
    expect(posts.length).toEqual(2)
  })

  test('post will be found by id , should succeed', async () => {
    const post = await getPostById(createdSamplePosts[0]._id)
    expect(post._id).toEqual(createdSamplePosts[0]._id)
  })
  test('should fail if Id does not exist', async () => {
    const post = await getPostById('000000000000000000000000')
    expect(post).toBeNull()
  })
})
describe('updating and deleting posts', () => {
  test('update post, should succeed', async () => {
    await updatePost(createdSamplePosts[0]._id, {
      title: 'Learning Redux and react',
    })
    const updatedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(updatedPost.title).toEqual('Learning Redux and react')
  })
  test('update only the mentioned part of the post', async () => {
    await updatePost(createdSamplePosts[0]._id, {
      title: 'Learning Redux and react',
    })
    const updatedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(updatedPost.tags).toEqual(['redux'])
  })
  test('delete by id, should succeed', async () => {
    await deletePost(createdSamplePosts[0]._id)
    const deletedPost = await Post.findById(createdSamplePosts[0]._id)
    expect(deletedPost).toBeNull()
  })
  test('should fail if the id does not exist', async () => {
    const result = await deletePost('000000000000000000000000')
    expect(result.deletedCount).toEqual(0)
  })
})

const samplePosts = [
  { title: 'Learning Redux', author: 'Daniel Bugl', tags: ['redux'] },
  { title: 'Learn React Hooks', author: 'Daniel Bugl', tags: ['react'] },
  {
    title: 'Full-Stack React Projects',
    author: 'Daniel Bugl',
    tags: ['react', 'nodejs'],
  },
  { title: 'Guide to TypeScript' },
]
