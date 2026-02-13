import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PostService } from '../post-service';

@Component({
  standalone: true,
  selector: 'app-create',
  imports: [RouterModule, FormsModule],
  templateUrl: './create.html',
  styleUrls: ['./create.scss']
})
export class Create {
  name = '';
  description = '';
  price = 0;
  error = '';

  constructor(private postService: PostService, private router: Router){}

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

    this.postService.createPost(input).subscribe();

    alert("Post created");
    
    this.router.navigate(['posts']);
  }

}