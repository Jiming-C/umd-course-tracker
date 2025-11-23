import { Course, Section } from '../types';

export const parseCourseList = (html: string): Course[] => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const courses: Course[] = [];

    const courseElements = doc.querySelectorAll('.course');
    courseElements.forEach((el) => {
        const id = el.querySelector('.course-id')?.textContent?.trim();
        const title = el.querySelector('.course-title')?.textContent?.trim();
        const credits = el.querySelector('.course-min-credits')?.textContent?.trim();

        if (id && title && credits) {
            courses.push({
                id,
                title,
                credits,
                sections: [] // Will be populated by detail fetch
            });
        }
    });

    return courses;
};

export const parseCourseDetails = (html: string): Section[] => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const sections: Section[] = [];

    const sectionElements = doc.querySelectorAll('.section');
    sectionElements.forEach((el) => {
        const sectionId = el.querySelector('.section-id')?.textContent?.trim();
        const instructor = el.querySelector('.section-instructor')?.textContent?.replace('Instructor:', '').trim();
        const totalSeats = el.querySelector('.total-seats-count')?.textContent?.trim();
        const openSeats = el.querySelector('.open-seats-count')?.textContent?.trim();
        const waitlist = el.querySelector('.waitlist-count')?.textContent?.trim();

        const days = el.querySelector('.section-days')?.textContent?.trim();
        const startTime = el.querySelector('.class-start-time')?.textContent?.trim();
        const endTime = el.querySelector('.class-end-time')?.textContent?.trim();
        const building = el.querySelector('.building-code')?.textContent?.trim();
        const room = el.querySelector('.class-room')?.textContent?.trim();

        if (sectionId) {
            sections.push({
                id: sectionId,
                instructor: instructor || 'TBA',
                totalSeats: parseInt(totalSeats || '0', 10),
                openSeats: parseInt(openSeats || '0', 10),
                waitlist: parseInt(waitlist || '0', 10),
                days: days || '',
                startTime: startTime || '',
                endTime: endTime || '',
                location: building && room ? `${building} ${room}` : 'TBA'
            });
        }
    });

    return sections;
};
