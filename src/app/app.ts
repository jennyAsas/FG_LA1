import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
 standalone:true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('FG_Act1_JennyAsas_Information');
  title1 = "PERSONAL INFORMATION";
name = "JENNY MARIANAS ASAS";
age = 21;
gender = "Female";
date_of_birth = "August 14, 2004";
place_of_birth = "Gingoog City, Misamis Oriental";
contact_number = "0912321321";
address = "Ambiong, Baguio City";

title2 = "EDUCATION";
college = "  2025 - Present <br> Bachelor of Science in Computer Science <br> University of Baguio <br> Baguio City <br>";
juniorHigh = "  2016 - 2020 <br> Junior High School <br> Mimbunga National High School <br> Gingoog City <br>";
seniorHigh = "  2020 - 2022 <br> Senior High School <br> Mimbunga National High School <br> Gingoog City <br>";  

title3 = "AWARDS AND RECONGNITION";
awards = "2023 <Graduated with Honors <br> Mimbunga National High School<br> Graduated With Honors<br> <br>2021-2022 Academic Achiever <br> Mimbunga National High School";

title4 = "SKILLS AND TALENTS";
skill = "Communication Skills";
skill1 = "Problem Solving Skills";
skill2 = "Teamwork Skills";

talent1= "Creative Designer"; 
talent2 = "Singing";
talent3 = "Name Signature Making";
talent4 = "Video Editing";
talent5 = "Photo Editing";  
}