import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, NgModel } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'AngularFormTask';
  @ViewChild("signUpForm") signUpForm !: NgForm

  onSingUp(){
    console.log('hello')
    console.log(this.signUpForm)
  }
  ngOnInit(): void {
    // console.log('hello')
    // console.log(this.signUpForm)
  }
}
