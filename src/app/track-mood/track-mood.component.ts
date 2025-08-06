import { Component, OnInit } from '@angular/core';
import { PredictionEvent } from '../prediction-event';
import { LogService } from '../log.service';
import { MoodEntry } from '../mood-entry';
@Component({
  selector: 'app-track-mood',
  templateUrl: './track-mood.component.html',
  styleUrls: ['./track-mood.component.css']
})
export class TrackMoodComponent implements OnInit {
  gesture: String = "";
  inputValue:string;
  currMood:MoodEntry = {} as MoodEntry;
  mood_data:Array<string>;
  constructor(private logService: LogService) {
    this.currMood.mood = ""
    this.currMood.date = new Date()
   }

  ngOnInit(): void {
  }

  prediction(event: PredictionEvent){
    if (this.gesture == "" && event.getPrediction() != "None") {
      this.gesture = event.getPrediction();
      this.getMood();
    }

    // this.gesture = event.getPrediction();
  }

  public addItem(inputValue: string){
    this.currMood.mood = inputValue
    this.currMood.date = new Date()
    this.logService.addItem(this.currMood)
  }

  public getMood() {
    if (this.gesture == "Two Open Hands") {
      this.mood_data = ["assets/happy.jpg", "happy"]
    }
    else if (this.gesture == "Open Hand") {
      this.mood_data = ["assets/calm.jpg", "calm"]
    }
    else if (this.gesture == "Two Closed Hands") {
      this.mood_data = ["assets/angry.jpg", "angry"]
    }
    else if (this.gesture == "Closed Hand") {
      this.mood_data = ["assets/sad.jpg", "sad"]
    }
    else if (this.gesture == "One Open Hand & One Closed Hand") {
      this.mood_data = ["assets/neutral.jpg", "neutral"]
    }
    else if (this.gesture == "Hand Pinching") {
      this.mood_data = ["assets/tired.jpg", "tired"]
    }
    else if (this.gesture == "One Open Hand & One Hand Pointing") {
      this.mood_data = ["assets/excited.jpg", "excited"]
    }
  }
}
