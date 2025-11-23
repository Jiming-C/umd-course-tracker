import { useState, useEffect } from 'react';
import CourseCard from './CourseCard';
import { parseCourseList } from '../utils/scraper';
import { Search, Loader2 } from 'lucide-react';
import { Course } from '../types';

interface CourseListProps {
    onCourseSelect: (course: Course) => void;
}

const CourseList = ({ onCourseSelect }: CourseListProps) => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('All');

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await fetch('/testudo.html');
                const html = await response.text();
                const parsedCourses = parseCourseList(html);
                setCourses(parsedCourses);
            } catch (error) {
                console.error('Failed to fetch courses:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.title.toLowerCase().includes(searchTerm.toLowerCase());

        const level = course.id.match(/\d{3}/)?.[0].charAt(0) + '00';
        const matchesLevel = selectedLevel === 'All' || level === selectedLevel;

        return matchesSearch && matchesLevel;
    });

    // Group courses by level
    const groupedCourses = filteredCourses.reduce((acc, course) => {
        const level = course.id.match(/\d{3}/)?.[0].charAt(0) + '00';
        if (level) {
            if (!acc[level]) acc[level] = [];
            acc[level].push(course);
        }
        return acc;
    }, {} as Record<string, Course[]>);

    const sortedLevels = Object.keys(groupedCourses).sort();

    // Get all available levels for the dropdown
    const allLevels = Array.from(new Set(courses.map(course => {
        return course.id.match(/\d{3}/)?.[0].charAt(0) + '00';
    }))).filter(Boolean).sort();

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#0055EA]" />
            </div>
        );
    }

    return (
        <div className="w-full space-y-6 font-['Tahoma']">
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full rounded-none border border-[#7F9DB9] bg-white py-2 pl-9 pr-4 text-black shadow-none placeholder:text-gray-400 focus:border-[#0055EA] focus:ring-0 sm:text-sm"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-32 rounded-none border border-[#7F9DB9] bg-white py-2 px-3 text-black shadow-none focus:border-[#0055EA] focus:ring-0 sm:text-sm"
                >
                    <option value="All">All Levels</option>
                    {allLevels.map(level => (
                        <option key={level} value={level}>{level} Level</option>
                    ))}
                </select>
            </div>

            {filteredCourses.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">No courses found matching your search.</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {sortedLevels.map(level => (
                        <div key={level} className="space-y-3">
                            <h2 className="text-lg font-bold text-[#003399] border-b border-[#D1CEBF] pb-1">
                                {level} Level Courses
                            </h2>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {groupedCourses[level].map((course) => (
                                    <CourseCard
                                        key={course.id}
                                        course={course}
                                        onClick={onCourseSelect}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CourseList;
