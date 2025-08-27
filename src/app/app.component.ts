import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PostComponent } from './components/post/post.component';


interface Post {
  name:string;
  img:string;
  time:string;
  text:string;
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PostComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  data:Array<Post> = [];

  async ngOnInit() {
    this.data = await (await fetch('./assets/data/posts.json')).json();
  }

}
