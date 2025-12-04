import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-anihome',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './anihome.component.html',
  styleUrl: './anihome.component.scss'
})
export class AnihomeComponent implements OnInit {

  @HostListener('window:scroll', [])
  @ViewChild('topScroll') topScroll!: ElementRef;

    scrollLeft() {
    this.topScroll.nativeElement.scrollBy({
      left: -300,
      behavior: 'smooth'
    });
  }

    scrollRight() {
    this.topScroll.nativeElement.scrollBy({
      left: 300,
      behavior: 'smooth'
    });
  }

ngOnInit() {
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".custome-navbar");
    if (window.scrollY > 50) {
      navbar?.classList.add("scrolled");
    } else {
      navbar?.classList.remove("scrolled");
    }
  });
}

showFullDesc = false;

  get shortDescription() {
    return this.anime.description.slice(0, 120) + '...';
  }

  // Dynamic anime data
  anime = {
    name: 'Beast Saga', // replace dynamically later if needed
    logo:"../../../assets/anime-logos/one-piece-title.png",
    description: 'One Piece is a long-running Japanese manga and anime series about Monkey D. Luffy, a young pirate with rubber-like abilities who dreams of finding the legendary treasure known as "One Piece" to become the next Pirate King.'
  };

  newOnAnime = [
  {
    img: "../../../assets/new-on-sections/BEASTSAGA_1280x720.jpg",
    episodes: "26 Episodes · TVY7",
    description: "Beast Saga takes place on a distant planet in our galaxy called Beast, where three beast tribes fight…"
  },
  {
    img: "../../../assets/new-on-sections/1000000056829_1280x720.jpg",
    episodes: "24 Episodes · TV14",
    description: "A mysterious power awakens as heroes join forces…"
  },
  {
    img: "../../../assets/new-on-sections/MYSTERIOUSJOKER_1280x720.jpg",
    episodes: "12 Episodes · TVY7",
    description: "A thief with a heart of gold embarks on incredible adventures…"
  },
  {
    img: "../../../assets/new-on-sections/SHININGTEARSXWIND_1280x720.jpg",
    episodes: "22 Episodes · TV13",
    description: "Two worlds collide as warriors rise to defend their destiny…"
  },
  {
    img: "../../../assets/new-on-sections/1000000056859_1280x720.jpg",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  }
];

  top10 = [
  {
    img: "../../../assets/top-10-sections/hagimane-ipo.png",
    episodes: "26 Episodes · TVY7",
    description: "Beast Saga takes place on a distant planet in our galaxy called Beast, where three beast tribes fight…"
  },
  {
    img: "../../../assets/top-10-sections/city-hunter.png",
    episodes: "24 Episodes · TV14",
    description: "A mysterious power awakens as heroes join forces…"
  },
  {
    img: "../../../assets/top-10-sections/little-monster.png",
    episodes: "12 Episodes · TVY7",
    description: "A thief with a heart of gold embarks on incredible adventures…"
  },
  {
    img: "../../../assets/top-10-sections/image-magic.png",
    episodes: "22 Episodes · TV13",
    description: "Two worlds collide as warriors rise to defend their destiny…"
  },
  {
    img: "../../../assets/top-10-sections/street-fighter.png",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  },
    {
    img: "../../../assets/top-10-sections/terror.png",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  },
    {
    img: "../../../assets/top-10-sections/shining-tears.png",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  },
    {
    img: "../../../assets/top-10-sections/beast-saga.png",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  },
    {
    img: "../../../assets/top-10-sections/the-house.png",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  },
    {
    img: "../../../assets/top-10-sections/devil-man.png",
    episodes: "40 Episodes · TVY7",
    description: "Legends return to challenge powers beyond imagination…"
  }
];

track(e: MouseEvent) {
  document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
}

exclList = [
  {
    img: '../../../assets/Exclusive-sections/anime-decade.jpg'
  },
  {
    img: '../../../assets/Exclusive-sections/atoz.jpg'
  },
  {
    img: '../../../assets/Exclusive-sections/father-of-anime.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/fighting-families.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/found-families.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/IR-in.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/naughty.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/nice.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/not-anime.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/pride-anime.jpg'
  },
    {
    img: '../../../assets/Exclusive-sections/thankful-anime.png'
  },
    {
    img: '../../../assets/Exclusive-sections/yummy.png'
  }
];



}
