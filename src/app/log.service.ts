import { Injectable } from '@angular/core';
import { MoodEntry } from './mood-entry';
@Injectable({
  providedIn: 'root'
})
export class LogService {
  private items:string[];
  constructor() {
    if(!this.items) {
      this.items = []
    }
    
   }

  addItem(item: MoodEntry) {
    let itemArray = sessionStorage.getItem("array")
    let temp:MoodEntry[] = []
    if(itemArray != null) {
      temp = JSON.parse(itemArray)
    }
    console.log(temp)
    temp.push(item)
    sessionStorage.setItem("array", JSON.stringify(temp))
  }

  getItems() {
    try {
      return sessionStorage.getItem("array")
    } catch (e) {
      return null;
    }
    
  }
}
