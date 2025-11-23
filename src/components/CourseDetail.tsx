import { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Clock, Bell, Users, BellRing } from 'lucide-react';
import { parseCourseDetails } from '../utils/scraper';
import { generateMockHistory } from '../utils/mockData';
import { requestNotificationPermission, sendNotification } from '../utils/notifications';
import { getBuildingName } from '../utils/buildings';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Course, Section } from '../types';
import Button from './xp/Button';

interface CourseDetailProps {
    course: Course;
    onBack: () => void;
}

const CourseDetail = ({ course, onBack }: CourseDetailProps) => {
    const [sections, setSections] = useState<Section[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedSection, setSelectedSection] = useState<Section | null>(null);
    const [historyData, setHistoryData] = useState<any[]>([]);
    const [notificationsEnabled, setNotificationsEnabled] = useState(false);

    const toggleNotifications = async () => {
        if (!notificationsEnabled) {
            const granted = await requestNotificationPermission();
            if (granted) {
                setNotificationsEnabled(true);
                sendNotification('Alerts Enabled', `You will be notified when seats open for ${course.id}`);
            }
        } else {
            setNotificationsEnabled(false);
        }
    };

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                // Fetch from local scraped files in public/courses/
                const url = `/courses/${course.id}.html`;
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const html = await response.text();
                const parsedSections = parseCourseDetails(html);
                setSections(parsedSections);
                if (parsedSections.length > 0) {
                    setSelectedSection(parsedSections[0]);
                } else {
                    setSections([]);
                }
            } catch (error) {
                console.error('Failed to fetch details:', error);
                setSections([]); // Clear sections on error
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [course]);

    useEffect(() => {
        if (selectedSection) {
            setHistoryData(generateMockHistory(course.id, selectedSection.id));
        }
    }, [selectedSection, course.id]);

    if (loading) {
        return <div className="text-black p-4">Loading...</div>;
    }

    return (
        <div className="w-full space-y-4 font-['Tahoma']">
            <Button
                onClick={onBack}
                className="flex items-center gap-1"
            >
                <ArrowLeft className="h-3 w-3" />
                Back
            </Button>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="rounded-[3px] border border-[#D1CEBF] bg-white p-6 shadow-sm">
                        <div className="flex items-start justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-black tracking-tight">{course.id}</h1>
                                <p className="mt-1 text-sm text-gray-600">{course.title}</p>
                            </div>
                            <Button
                                onClick={toggleNotifications}
                                className="flex items-center gap-2"
                                variant={notificationsEnabled ? 'success' : 'default'}
                            >
                                {notificationsEnabled ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
                                {notificationsEnabled ? 'Alerts On' : 'Get Alerts'}
                            </Button>
                        </div>

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="rounded-[3px] border border-[#D1CEBF] bg-[#F5F5F5] p-3">
                                <div className="text-xs text-gray-500">Credits</div>
                                <div className="mt-1 text-lg font-bold text-black">{course.credits}</div>
                            </div>
                            <div className="rounded-[3px] border border-[#D1CEBF] bg-[#F5F5F5] p-3">
                                <div className="text-xs text-gray-500">Total Sections</div>
                                <div className="mt-1 text-lg font-bold text-black">{sections.length}</div>
                            </div>
                            <div className="rounded-[3px] border border-[#D1CEBF] bg-[#F5F5F5] p-3">
                                <div className="text-xs text-gray-500">Open Seats</div>
                                <div className="mt-1 text-lg font-bold text-green-600">
                                    {sections.reduce((acc, curr) => acc + curr.openSeats, 0)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Seat History Graph */}
                    <div className="rounded-[3px] border border-[#D1CEBF] bg-white p-4 shadow-sm">
                        <h3 className="mb-4 text-sm font-bold text-[#003399] flex items-center gap-2 border-b border-[#D1CEBF] pb-1">
                            <Clock className="h-4 w-4" />
                            Seat History ({selectedSection?.id || 'All'})
                        </h3>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={historyData}>
                                    <defs>
                                        <linearGradient id="colorSeats" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0055EA" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0055EA" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                                    <XAxis
                                        dataKey="date"
                                        stroke="#666"
                                        tick={{ fill: '#666', fontSize: 10 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <YAxis
                                        stroke="#666"
                                        tick={{ fill: '#666', fontSize: 10 }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#FFFFE1', borderColor: '#000', color: '#000', fontSize: '11px' }}
                                        itemStyle={{ color: '#0055EA' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="seats"
                                        stroke="#0055EA"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorSeats)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Sidebar - Sections List */}
                <div className="space-y-4">
                    <div className="rounded-[3px] border border-[#D1CEBF] bg-white p-4 shadow-sm h-fit max-h-[600px] overflow-y-auto">
                        <h3 className="mb-3 text-sm font-bold text-[#003399] border-b border-[#D1CEBF] pb-1">Sections</h3>
                        <div className="space-y-2">
                            {sections.map((section) => (
                                <div
                                    key={section.id}
                                    onClick={() => setSelectedSection(section)}
                                    className={`cursor-pointer rounded-[2px] p-3 border transition-all ${selectedSection?.id === section.id
                                        ? 'bg-[#EAF2FF] border-[#0055EA]'
                                        : 'bg-white border-transparent hover:bg-[#F5F5F5] hover:border-[#D1CEBF]'
                                        }`}
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-bold text-black text-sm">{section.id}</span>
                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm border ${section.openSeats > 0
                                            ? 'bg-[#EAF6EA] text-green-700 border-green-200'
                                            : 'bg-[#FEEAEA] text-red-700 border-red-200'
                                            }`}>
                                            {section.openSeats} Open
                                        </span>
                                    </div>
                                    <div className="space-y-0.5 text-xs text-gray-600">
                                        <div className="flex items-center gap-1.5">
                                            <Users className="h-3 w-3 text-gray-400" />
                                            {section.instructor}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="h-3 w-3 text-gray-400" />
                                            {section.days} {section.startTime}-{section.endTime}
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <MapPin className="h-3 w-3 text-gray-400" />
                                            {section.location}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="rounded-[3px] border border-[#D1CEBF] bg-white p-4 shadow-sm">
                        <h3 className="mb-3 text-sm font-bold text-[#003399] flex items-center gap-2 border-b border-[#D1CEBF] pb-1">
                            <MapPin className="h-4 w-4" />
                            Location
                        </h3>
                        <div className="aspect-video w-full rounded-[2px] border border-[#7F9DB9] bg-[#F5F5F5] flex items-center justify-center relative overflow-hidden group">
                            {/* Simple map integration using Google Maps Embed API */}
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                style={{ border: 0 }}
                                src={`https://www.google.com/maps?q=${encodeURIComponent(
                                    selectedSection?.location
                                        ? (() => {
                                            const [code] = selectedSection.location.split(' ');
                                            return getBuildingName(code);
                                        })()
                                        : 'University of Maryland'
                                )}&output=embed`}
                                allowFullScreen
                                className="opacity-70 group-hover:opacity-100 transition-opacity"
                            ></iframe>
                        </div>
                        <p className="mt-2 text-xs text-gray-500 text-center">
                            {selectedSection?.location ? (
                                <>
                                    <span className="font-bold text-black">
                                        {getBuildingName(selectedSection.location.split(' ')[0])}
                                    </span>
                                    <span className="block opacity-70">
                                        Room {selectedSection.location.split(' ')[1] || ''}
                                    </span>
                                </>
                            ) : 'Select a section to view location'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
