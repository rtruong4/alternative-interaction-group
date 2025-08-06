import { Component, OnInit } from '@angular/core';
import { LogService } from '../log.service';
import { MoodEntry } from '../mood-entry';
@Component({
  selector: 'app-view-log',
  templateUrl: './view-log.component.html',
  styleUrls: ['./view-log.component.css']
})
export class ViewLogComponent implements OnInit {

  constructor(private logService: LogService) { }

  ngOnInit(): void {
    let itemArray = sessionStorage.getItem("array")
    let temp:MoodEntry[] = []
    if(itemArray != null) {
      temp = JSON.parse(itemArray)
    }

    console.log(temp)
  }

  public printItems(){
    
    
  }

}
