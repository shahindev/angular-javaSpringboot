import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PostService } from '../post-service';
import { Post } from '../post';

@Component({
  standalone: true,
  selector: 'app-edit',
  imports: [RouterModule, FormsModule],
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss']
})
export class Edit {
  id = '';
  name = '';
  description = '';
  price = 0;
  error = '';

  constructor(private postService: PostService, private router: Router, private route: ActivatedRoute){}

  ngOnInit(): void{
    this.id = this.route.snapshot.params['postId'];
    this.postService.findPost(this.id).subscribe((post: Post) => {
        this.name = post.name;
        this.description = post.description;
        this.price = post.price;
    })
  }

  submit(){
    if(!this.name || !this.description){
      this.error = "Name and Description fields are required.";
      return;
    }

    const input = {
      name: this.name,
      description: this.description,
      price: this.price,
      id: 1
    };

    this.postService.updatePost(this.id, input).subscribe();

    alert("Post updated");
    
    this.router.navigate(['posts']);
  }

}