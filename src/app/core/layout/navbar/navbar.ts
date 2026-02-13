import {
    Component,
    signal,
    HostListener,
    inject,
    PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
    label: string;
    path: string;
    hasDropdown?: boolean;
}

@Component({
    selector: 'app-navbar',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './navbar.html',
})
export class NavbarComponent {
    private platformId = inject(PLATFORM_ID);

    protected isScrolled = signal(false);
    protected isXlScreen = signal(false);
    protected isMobileMenuOpen = signal(false);
    protected isSearchOpen = signal(false);

    constructor() {
        if (isPlatformBrowser(this.platformId)) {
            this.isXlScreen.set(window.innerWidth <= 1200);
        }
    }

    protected readonly navLinks: NavLink[] = [
        { label: 'Home', path: '/', hasDropdown: true },
        { label: 'Pages', path: '/pages', hasDropdown: true },
        { label: 'Services', path: '/services', hasDropdown: true },
        { label: 'Portfolio', path: '/portfolio', hasDropdown: true },
        { label: 'Blog', path: '/blog', hasDropdown: true },
        { label: 'Contact', path: '/contact', hasDropdown: true },
    ];

    @HostListener('window:scroll')
    onWindowScroll() {
        if (isPlatformBrowser(this.platformId)) {
            this.isScrolled.set(window.scrollY > 140);
        }
    }

    @HostListener('window:resize')
    onWindowResize() {
        if (isPlatformBrowser(this.platformId)) {
            this.isXlScreen.set(window.innerWidth <= 1200);
        }
    }

    toggleMobileMenu() {
        this.isMobileMenuOpen.update((v) => !v);
    }

    closeMobileMenu() {
        this.isMobileMenuOpen.set(false);
    }

    toggleSearch() {
        this.isSearchOpen.update((v) => !v);
    }
}
