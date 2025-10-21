import { Component, computed, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(private router: Router) {}

  navItems = computed(() => {
    const role = this.role();
    if (role === 'Admin') {
      return ['Students', 'Teachers', 'Academic-Management', 'Events'];
    } else if(role === 'Teacher') {
      return ['Classes', 'Timetable', 'Assignments', 'Student Progress'];
    } else {
      return ['Subjects', 'Timetable', 'Schedule', 'Exams'];
    }
  });

  pageName = input<String>();

  role = input.required<String>();

  ngAfterViewInit(): void {
    this.initializeNavbarScript();
  }

  initializeNavbarScript(): void {
    const mobileMenuButton = document.querySelector('button[aria-controls="mobile-menu"]');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = mobileMenuButton?.querySelectorAll('svg');

    let isMenuOpen = false;

    mobileMenuButton?.addEventListener('click', () => {
      isMenuOpen = !isMenuOpen;
      mobileMenu?.classList.toggle('hidden');
      // Toggle icons
      if (isMenuOpen) {
        if (menuIcon) {
          menuIcon[0].classList.add('hidden');
          menuIcon[1].classList.remove('hidden');
        }
      } else {
        menuIcon![0].classList.remove('hidden');
        menuIcon![1].classList.add('hidden');
      }
    });

    // Profile dropdown toggle
    const profileButton = document.getElementById('user-menu-button');
    const profileMenu = profileButton?.parentElement?.nextElementSibling;
    let isProfileOpen = false;

    profileButton?.addEventListener('click', (e) => {
      e.stopPropagation();
      isProfileOpen = !isProfileOpen;
      profileMenu?.classList.toggle('show');
    });

    // Close profile dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (isProfileOpen && profileMenu && !profileMenu.contains(e.target as Node) && !profileButton.contains(e.target as Node)) {
        profileMenu.classList.remove('show');
        isProfileOpen = false;
      }
    });
  }

  logOut() {
    localStorage.removeItem('token');
    this.router.navigate(['/'])
  }

}
