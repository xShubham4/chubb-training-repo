import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {

  postService = inject(PostService);

  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);
  message = signal('');

  constructor() {
    this.loadPosts();
  }

  loadPosts() {
    this.postService.getPosts().subscribe({
      next: data => {
        this.posts.set(data);
        this.message.set('Posts loaded');
      },
      error: () => this.message.set('Unable to load posts')
    });
  }

  getPost(idText: string) {
    const id = Number(idText);
    this.selectedPost.set(null);

    if (!Number.isInteger(id) || id <= 0) {
      this.message.set('Invalid ID: enter a positive whole number');
      return;
    }

    this.postService.getPostById(id).subscribe({
      next: data => {
        this.selectedPost.set(data);
        this.message.set('Post found');
      },
      error: (err: HttpErrorResponse) => this.message.set(
        err.status === 404 ? `No post with ID ${id}` : 'Request failed'
      )
    });
  }

  addPost(title: string, body: string) {
    if (!title.trim() || !body.trim()) {
      this.message.set('Title and body are required');
      return;
    }

    this.postService.addPost({ userId: 1, title, body }).subscribe({
      next: data => {
        this.posts.update(oldPosts => [
          data,
          ...oldPosts.filter(post => post.id !== data.id)
        ]);
        this.message.set(`Post created with ID ${data.id}`);
      },
      error: () => this.message.set('Unable to create post')
    });
  }

  updatePost(idText: string, title: string, body: string) {
    const existingPost = this.findPost(idText);
    if (!existingPost) return;

    if (!title.trim() || !body.trim()) {
      this.message.set('Title and body are required');
      return;
    }

    const updatedPost = { ...existingPost, title, body };

    this.postService.updatePost(existingPost.id, updatedPost).subscribe({
      next: data => {
        this.posts.update(oldPosts =>
          oldPosts.map(post => post.id === existingPost.id ? data : post)
        );
        this.selectedPost.set(null);
        this.message.set('Post updated');
      },
      error: () => this.message.set('Unable to update post')
    });
  }

  deletePost(idText: string) {
    const existingPost = this.findPost(idText);
    if (!existingPost) return;

    this.postService.deletePost(existingPost.id).subscribe({
      next: () => {
        this.posts.update(oldPosts =>
          oldPosts.filter(post => post.id !== existingPost.id)
        );
        this.selectedPost.set(null);
        this.message.set('Post deleted');
      },
      error: () => this.message.set('Unable to delete post')
    });
  }

  private findPost(idText: string) {
    const foundPost = this.posts().find(post => post.id === Number(idText));
    if (!foundPost) {
      this.message.set('Invalid ID: no such post in the list');
    }
    return foundPost;
  }

}