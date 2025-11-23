import { ChevronRight, Users, Clock } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
    course: Course;
    onClick: (course: Course) => void;
}

const CourseCard = ({ course, onClick }: CourseCardProps) => {
    return (
        <div
            onClick={() => onClick(course)}
            className="group relative overflow-hidden rounded-[3px] border border-[#D1CEBF] bg-white p-4 shadow-sm hover:border-[#0055EA] hover:bg-[#F3F8FE] cursor-pointer"
        >
            <div className="relative">
                <div className="flex items-start justify-between">
                    <div>
                        <span className="inline-flex items-center rounded-sm bg-[#EAF2FF] px-2 py-0.5 text-[10px] font-bold text-[#0055EA] border border-[#0055EA]/20">
                            {course.credits} Credits
                        </span>
                        <h3 className="mt-2 text-lg font-bold text-black tracking-tight font-['Tahoma']">
                            {course.id}
                        </h3>
                    </div>
                    <div className="rounded-sm bg-[#ECE9D8] p-1 text-gray-500 group-hover:bg-[#0055EA] group-hover:text-white border border-[#D1CEBF] group-hover:border-[#0055EA]">
                        <ChevronRight className="h-4 w-4" />
                    </div>
                </div>

                <p className="mt-1 text-xs text-gray-600 line-clamp-2 h-8 font-['Tahoma']">
                    {course.title}
                </p>

                <div className="mt-4 flex items-center gap-4 border-t border-[#ECE9D8] pt-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Users className="h-3.5 w-3.5 text-green-600" />
                        <span className="font-medium text-black">Check Seats</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Clock className="h-3.5 w-3.5 text-orange-500" />
                        <span className="font-medium text-black">History</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
