import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackMoodComponent } from './track-mood.component';

describe('TrackMoodComponent', () => {
  let component: TrackMoodComponent;
  let fixture: ComponentFixture<TrackMoodComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TrackMoodComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TrackMoodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
