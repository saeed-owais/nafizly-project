import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-footer',
    imports: [RouterLink],
    templateUrl: './footer.html',
})
export class FooterComponent {
    protected currentYear = new Date().getFullYear();

    protected readonly quickLinks = [
        { label: 'Home', path: '/' },
        { label: 'About Us', path: '/about' },
        { label: 'Services', path: '/services' },
        { label: 'Pricing', path: '/pricing' },
        { label: 'Blog', path: '/blog' },
        { label: 'Contact', path: '/contact' },
    ];

    protected readonly services = [
        'SEO Optimization',
        'Digital Marketing',
        'Content Strategy',
        'Social Media',
        'PPC Advertising',
        'Web Analytics',
    ];

    protected readonly socials = [
        { icon: 'facebook', url: '#', label: 'Facebook' },
        { icon: 'twitter', url: '#', label: 'Twitter' },
        { icon: 'linkedin', url: '#', label: 'LinkedIn' },
        { icon: 'instagram', url: '#', label: 'Instagram' },
    ];
}
