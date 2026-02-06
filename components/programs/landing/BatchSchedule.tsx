"use client"

import React from 'react'

interface Batch {
    programName: string
    startDate: string
    timing: string
    mode: string
    status?: string // e.g., "Few Seats Left", "Filling Fast"
    batchType?: string // e.g., "Weekend", "Weekday"
}

interface BatchScheduleProps {
    batches: Batch[]
}

const BatchSchedule: React.FC<BatchScheduleProps> = ({ batches }) => {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-[#fc2f32] mb-8 text-left border-l-4 border-brand-red pl-4">
                    Schedule of upcoming batches :
                </h2>

                <div className="overflow-x-auto shadow-lg rounded-xl border border-gray-200 mb-4">
                    <table className="min-w-full divide-y divide-gray-200 bg-white">
                        <thead className="bg-[#1a365d] text-white">
                            <tr>
                                <th scope="col" className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                                    Program Name
                                </th>
                                <th scope="col" className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                                    Start Date
                                </th>
                                <th scope="col" className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                                    Timing
                                </th>
                                <th scope="col" className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                                    Availability
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {batches.map((batch, index) => (
                                <tr
                                    key={index}
                                    className={`hover:bg-blue-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                                >
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        <div className="flex flex-col">
                                            <span>{batch.programName}</span>
                                            {batch.batchType && (
                                                <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-semibold bg-gray-100 text-gray-600 rounded w-fit border border-gray-200">
                                                    {batch.batchType}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-semibold">
                                        {batch.startDate}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        {batch.timing}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <div className="flex flex-col items-start gap-1">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                {batch.mode}
                                            </span>
                                            {batch.status && (
                                                <span className="px-2 inline-flex text-[10px] leading-4 font-bold rounded-full bg-red-100 text-red-600 animate-pulse">
                                                    🔥 {batch.status}
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 italic bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                    <span className="text-xl">💡</span>
                    <p>Weekend batches are best suited for working professionals.</p>
                </div>
            </div>
        </section>
    )
}

export default BatchSchedule
