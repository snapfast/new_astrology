'use client';

import { useState, useEffect, useMemo, useRef, KeyboardEvent } from 'react';
import PageHeader from '@/components/PageHeader';
import { useNominatim } from '@/hooks/useNominatim';
import ExploreTools from '@/components/ExploreTools';
import { calculateBTRData } from '@/lib/btr';
import KundliChart from '@/components/KundliChart';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from '@/context/LanguageContext';
import { useProfileHistory, formatDobDisplay } from '@/hooks/useProfileHistory';
import { type StoredChartData } from '@/lib/types';

export default function BtrClientPage() {
  const { lang } = useLanguage();

  // State for initial details
  const [name, setName] = useState("Jane Doe");
  const [dob, setDob] = useState("1990-01-01");
  const [tob, setTob] = useState("12:00:00");
  const [pob, setPob] = useState("New Delhi, Delhi, India");
  const [lat, setLat] = useState("28.6139");
  const [lon, setLon] = useState("77.2090");
  const [gender, setGender] = useState<"Male"|"Female">("Male");

  // State for dynamic BTR details
  const [currentTob, setCurrentTob] = useState(tob);

  const { suggestions, isSearching: isLoading, fetchSuggestions } = useNominatim();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const {
    filteredHistory,
    showHistory,
    setShowHistory,
    activeHistoryIndex,
    setActiveHistoryIndex,
    historyRef,
    saveProfile,
    handleSelectHistory,
    handleHistoryKeyDown
  } = useProfileHistory(name);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        setActiveSuggestionIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const onProfileSelect = (item: StoredChartData) => {
    hasEditedPobRef.current = false;
    setName(item.name);
    if (item.dob) {
      const parts = item.dob.split('-');
      if (parts.length === 3) {
        if (parts[0].length === 4) {
          setDob(item.dob);
        } else {
          setDob(`${parts[2]}-${parts[1]}-${parts[0]}`);
        }
      }
    }
    if (item.tob) {
      setTob(item.tob);
      setCurrentTob(item.tob);
    }
    setPob(item.pob);
    if (item.coords) {
      setLat(item.coords.lat);
      setLon(item.coords.lon);
    }
    if (item.gender) {
      setGender(item.gender);
    }
  };

  const saveCurrentBtrProfile = (
    profileName: string,
    profileDob: string,
    profileTob: string,
    profilePob: string,
    profileLat: string,
    profileLon: string,
    profileGender?: "Male" | "Female"
  ) => {
    if (!profileName.trim() || profileName.trim().length < 2 || profileName.trim() === 'Jane Doe') return;
    if (!profileDob || !profileDob.includes('-')) return;
    const [year, month, day] = profileDob.split('-');
    const dobFormatted = `${day}-${month}-${year}`;
    saveProfile({
      name: profileName.trim(),
      dob: dobFormatted,
      tob: profileTob,
      pob: profilePob,
      coords: { lat: profileLat, lon: profileLon },
      gender: profileGender
    });
  };

  const hasEditedPobRef = useRef(false);

  useEffect(() => {
    if (!hasEditedPobRef.current) return;
    fetchSuggestions(pob);
  }, [pob, fetchSuggestions]);

  const handleSuggestionKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSuggestionIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestionIndex(prev => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter' && activeSuggestionIndex >= 0) {
      e.preventDefault();
      const suggestion = suggestions[activeSuggestionIndex];
      hasEditedPobRef.current = false;
      setPob(suggestion.name);
      setLat(suggestion.lat);
      setLon(suggestion.lon);
      setShowSuggestions(false);
      setActiveSuggestionIndex(-1);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setActiveSuggestionIndex(-1);
    }
  };

  const btrData = useMemo(() => {
    if (!dob || !currentTob || !lat || !lon) return null;
    try {
        return calculateBTRData(dob, currentTob, lat, lon, gender);
    } catch {
        return null;
    }
  }, [dob, currentTob, lat, lon, gender]);

  const adjustTime = (secondsDelta: number) => {
    if (!dob || !currentTob) return;
    const [year, month, day] = dob.split('-').map(Number);
    const [h, m, s] = currentTob.split(':').map(Number);
    if (!year || !month || !day || isNaN(h) || isNaN(m)) return;
    const date = new Date(year, month - 1, day, h, m, isNaN(s) ? 0 : s);
    if (isNaN(date.getTime())) return;
    date.setSeconds(date.getSeconds() + secondsDelta);

    const newY = date.getFullYear();
    const newMo = String(date.getMonth() + 1).padStart(2, '0');
    const newD = String(date.getDate()).padStart(2, '0');
    const newH = String(date.getHours()).padStart(2, '0');
    const newM = String(date.getMinutes()).padStart(2, '0');
    const newS = String(date.getSeconds()).padStart(2, '0');

    setDob(`${newY}-${newMo}-${newD}`);
    setCurrentTob(`${newH}:${newM}:${newS}`);
    setTob(`${newH}:${newM}:${newS}`);
  };

  return (
    <div className="min-h-screen bg-surface pb-16 flex flex-col">
      <Navbar />

      <PageHeader
        title="Birth Time Rectification (BTR)"
        subtitle="Vedic Tool"
        description="Interactive tool to adjust and rectify your exact birth time. - Beta tool, not fully tested."
      />

      <main className="flex-grow container mx-auto px-4 mt-8 space-y-8 relative">

        {/* Styled Form Section matching Horoscope Page */}
        <section className="bg-background relative z-20 pt-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-surface p-5 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-outline/20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-5">
                  {/* Name Input */}
                  <div
                    className="space-y-1.5 relative"
                    ref={historyRef}
                    onBlur={(e) => {
                      if (e.relatedTarget && !historyRef.current?.contains(e.relatedTarget as Node)) {
                        setShowHistory(false);
                      }
                    }}
                  >
                    <label htmlFor="full-name" className={`text-[9px] md:text-[10px] font-medium text-on-surface uppercase ml-1 font-label ${lang === 'en' ? 'tracking-wider' : ''}`}>Full Name</label>
                    <div role="combobox" aria-expanded={showHistory && filteredHistory.length > 0} aria-haspopup="listbox" aria-controls="btr-history-listbox">
                      <input
                        id="full-name"
                        name="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (!showHistory) setShowHistory(true);
                          setActiveHistoryIndex(-1);
                        }}
                        onFocus={() => setShowHistory(true)}
                        onBlur={() => {
                          saveCurrentBtrProfile(name, dob, tob, pob, lat, lon, gender);
                        }}
                        onKeyDown={(e) => handleHistoryKeyDown(e, onProfileSelect)}
                        className="w-full px-4 py-2.5 md:py-3 bg-white border border-outline rounded-full focus:ring-1 focus:ring-accent/20 placeholder:text-secondary text-on-surface text-xs md:text-sm font-body"
                        placeholder="The earthly name of the soul..."
                        type="text"
                        autoComplete="off"
                        maxLength={100}
                        aria-autocomplete="list"
                      />
                    </div>

                    {showHistory && filteredHistory.length > 0 && (
                      <div className="absolute z-[60] left-0 right-0 top-full mt-1.5 bg-accent border border-white/10 rounded-2xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="px-4 py-2 bg-white/10 border-b border-white/5">
                          <span className="text-[9px] md:text-[10px] font-medium text-white uppercase font-label tracking-wider">Recent Profiles</span>
                        </div>
                        <ul id="btr-history-listbox" role="listbox" className="max-h-52 overflow-y-auto">
                          {filteredHistory.map((item, index) => (
                            <li key={index} id={`btr-history-option-${index}`} role="option" aria-selected={index === activeHistoryIndex}>
                              <button
                                type="button"
                            onClick={() => handleSelectHistory(item, onProfileSelect)}
                                onMouseEnter={() => setActiveHistoryIndex(index)}
                                className={`w-full text-left px-4 py-2.5 transition-colors group ${index === activeHistoryIndex ? 'bg-white/20' : 'hover:bg-white/10'}`}
                              >
                                <div className="flex flex-col gap-0.5">
                                  <span className="text-xs text-white font-body font-medium transition-colors">{item.name}</span>
                                  <div className="flex items-center gap-2 text-[9px] md:text-[10px] text-white/80 font-body">
                                    <span>{formatDobDisplay(item.dob)}</span>
                                    <span>•</span>
                                    <span className="truncate">{item.pob}</span>
                                  </div>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Date Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="dob-input" className={`text-[9px] md:text-[10px] font-medium text-on-surface uppercase ml-1 font-label ${lang === 'en' ? 'tracking-wider' : ''}`}>Date of Birth</label>
                    <div className="relative">
                      <input
                        id="dob-input"
                        type="date"
                        value={dob}
                        onChange={(e) => {
                          setDob(e.target.value);
                          saveCurrentBtrProfile(name, e.target.value, tob, pob, lat, lon, gender);
                        }}
                        className="w-full pl-4 pr-10 py-2.5 md:py-3 bg-white border border-outline rounded-full focus:ring-1 focus:ring-accent/20 text-transparent text-xs md:text-sm font-body cursor-pointer relative z-10"
                      />
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-on-surface text-xs md:text-sm font-body z-20">
                        {(() => {
                          if (!dob) return '';
                          const [y, m, d] = dob.split('-');
                          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                          const monthIdx = parseInt(m, 10) - 1;
                          if (monthIdx >= 0 && monthIdx < 12) {
                            return `${parseInt(d, 10)} ${months[monthIdx]} ${y}`;
                          }
                          return dob;
                        })()}
                      </div>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface/60 pointer-events-none text-base z-20" aria-hidden="true">calendar_month</span>
                    </div>
                  </div>

                  {/* Time Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="tob-input" className={`text-[9px] md:text-[10px] font-medium text-on-surface uppercase ml-1 font-label ${lang === 'en' ? 'tracking-wider' : ''}`}>Time of Birth</label>
                    <div className="relative">
                      <input
                        id="tob-input"
                        type="time"
                        step="1"
                        value={tob}
                        onChange={(e) => {
                          setTob(e.target.value);
                          setCurrentTob(e.target.value);
                          saveCurrentBtrProfile(name, dob, e.target.value, pob, lat, lon, gender);
                        }}
                        className="w-full pl-4 pr-10 py-2.5 md:py-3 bg-white border border-outline rounded-full focus:ring-1 focus:ring-accent/20 text-on-surface text-xs md:text-sm font-body cursor-pointer"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface/60 pointer-events-none text-base" aria-hidden="true">schedule</span>
                    </div>
                  </div>

                  {/* Place Input with Autocomplete */}
                  <div
                    className="space-y-1.5 relative"
                    ref={suggestionRef}
                    onBlur={(e) => {
                      if (e.relatedTarget && !suggestionRef.current?.contains(e.relatedTarget as Node)) {
                        setShowSuggestions(false);
                      }
                    }}
                  >
                    <label htmlFor="pob-input" className={`text-[9px] md:text-[10px] font-medium text-on-surface uppercase ml-1 font-label ${lang === 'en' ? 'tracking-wider' : ''}`}>Place of Birth</label>
                    <div role="combobox" aria-expanded={showSuggestions && (suggestions.length > 0 || isLoading)} aria-haspopup="listbox" aria-controls="suggestions-listbox">
                      <input
                        id="pob-input"
                        name="pob"
                        value={pob}
                        onChange={(e) => {
                          hasEditedPobRef.current = true;
                          setPob(e.target.value);
                          setShowSuggestions(true);
                          setActiveSuggestionIndex(-1);
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        onKeyDown={handleSuggestionKeyDown}
                        className="w-full px-4 py-2.5 md:py-3 bg-white border border-outline rounded-full focus:ring-1 focus:ring-accent/20 placeholder:text-secondary text-on-surface text-xs md:text-sm font-body"
                        placeholder="City, Country"
                        type="text"
                        autoComplete="off"
                      />
                    </div>
                    {showSuggestions && (suggestions.length > 0 || isLoading) && (
                      <div className="absolute z-50 left-0 right-0 top-full mt-1.5 bg-surface border border-outline/20 rounded-2xl shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        {isLoading ? (
                          <div className="px-4 py-3 text-xs text-on-surface font-body">Searching cities...</div>
                        ) : (
                          <ul id="suggestions-listbox" role="listbox" className="max-h-52 overflow-y-auto">
                            {suggestions.map((suggestion, index) => (
                              <li key={index} role="option" aria-selected={index === activeSuggestionIndex}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    hasEditedPobRef.current = false;
                                    setPob(suggestion.name);
                                    setLat(suggestion.lat);
                                    setLon(suggestion.lon);
                                    setShowSuggestions(false);
                                    setActiveSuggestionIndex(-1);
                                    saveCurrentBtrProfile(name, dob, tob, suggestion.name, suggestion.lat, suggestion.lon, gender);
                                  }}
                                  onMouseEnter={() => setActiveSuggestionIndex(index)}
                                  className={`w-full text-left px-4 py-2.5 text-xs md:text-sm text-on-surface font-body transition-colors ${index === activeSuggestionIndex ? 'bg-accent/20' : 'active:bg-accent/5'}`}
                                >
                                  {suggestion.name}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Gender Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="gender-input" className={`text-[9px] md:text-[10px] font-medium text-on-surface uppercase ml-1 font-label ${lang === 'en' ? 'tracking-wider' : ''}`}>Gender</label>
                    <div className="relative">
                      <select
                        id="gender-input"
                        value={gender}
                        onChange={e => {
                          const newGender = e.target.value as "Male"|"Female";
                          setGender(newGender);
                          saveCurrentBtrProfile(name, dob, tob, pob, lat, lon, newGender);
                        }}
                        className="w-full pl-4 pr-10 py-2.5 md:py-3 bg-white border border-outline rounded-full focus:ring-1 focus:ring-accent/20 text-on-surface text-xs md:text-sm font-body cursor-pointer appearance-none"
                      >
                         <option value="Male">Male</option>
                         <option value="Female">Female</option>
                      </select>
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface/60 pointer-events-none text-base" aria-hidden="true">wc</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Time Adjustment Bar */}
        <div className="sticky top-16 md:top-20 z-30 max-w-4xl mx-auto flex items-center justify-center p-2">
            <div className="flex items-center space-x-1 border border-outline/20 rounded-full p-2 bg-white/90 backdrop-blur shadow-sm">
                <button onClick={() => adjustTime(-3600)} className="px-3 py-1.5 text-xs font-medium text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition">-1 hour</button>
                <button onClick={() => adjustTime(-60)} className="px-3 py-1.5 text-xs font-medium text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition">-1 min</button>
                <button onClick={() => adjustTime(-1)} className="px-3 py-1.5 text-xs font-medium text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition">-1 sec</button>

                <span className="px-5 font-mono font-bold text-lg tracking-wider text-primary">{currentTob}</span>

                <button onClick={() => adjustTime(1)} className="px-3 py-1.5 text-xs font-medium text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition">+1 sec</button>
                <button onClick={() => adjustTime(60)} className="px-3 py-1.5 text-xs font-medium text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition">+1 min</button>
                <button onClick={() => adjustTime(3600)} className="px-3 py-1.5 text-xs font-medium text-on-surface bg-surface-container-low rounded-full hover:bg-surface-container transition">+1 hour</button>
            </div>
        </div>

        {btrData ? (
          <div className="flex flex-col gap-6 max-w-6xl mx-auto mt-4">
             {/* Charts Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20 flex flex-col items-center w-full">
                    <h3 className="font-bold text-center mb-3 text-on-surface">D1 - Lagna Chart</h3>
                    <KundliChart data={btrData.chartData.d1} />
                 </div>
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20 flex flex-col items-center w-full">
                    <h3 className="font-bold text-center mb-3 text-on-surface">D9 - Navamsa</h3>
                    <KundliChart data={btrData.chartData.d9} />
                 </div>
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20 flex flex-col items-center w-full">
                    <h3 className="font-bold text-center mb-3 text-on-surface">D24 - Chaturvimshamsha</h3>
                    <KundliChart data={btrData.chartData.d24} />
                 </div>
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20 flex flex-col items-center w-full">
                    <h3 className="font-bold text-center mb-3 text-on-surface">D60 - Shashtiamsha</h3>
                    <KundliChart data={btrData.chartData.d60} />
                 </div>
             </div>

             {/* BTR Techniques Section */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Tattva Siddhanta */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20">
                   <h3 className="text-lg font-bold border-b border-outline/10 pb-2 mb-3 text-on-surface">Tattva Siddhanta (Gender Rule)</h3>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Ascendant Element:</span>
                      <span className="font-medium text-on-surface">{btrData.tattva.rulingElement}</span>
                   </div>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Expected Gender:</span>
                      <span className="font-medium text-on-surface">{btrData.tattva.expectedGender}</span>
                   </div>
                   <div className="flex justify-between items-center mt-4 p-3 bg-surface-container-low rounded-2xl">
                      <span className="font-semibold text-on-surface">Match Status:</span>
                      {btrData.tattva.genderMatches ? (
                         <span className="text-green-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">check_circle</span> Matched</span>
                      ) : (
                         <span className="text-red-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">cancel</span> Mismatched</span>
                      )}
                   </div>
                </div>

                {/* Kunda */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20">
                   <h3 className="text-lg font-bold border-b border-outline/10 pb-2 mb-3 text-on-surface">Kunda (Lagna x 81)</h3>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Kunda Longitude:</span>
                      <span className="font-medium text-on-surface">{btrData.kunda.longitude.toFixed(2)}°</span>
                   </div>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Kunda Rasi:</span>
                      <span className="font-medium text-on-surface">{btrData.kunda.rasi}</span>
                   </div>
                   <div className="flex justify-between items-center mt-4 p-3 bg-surface-container-low rounded-2xl">
                      <span className="font-semibold text-on-surface">Lagna Trine Match:</span>
                      {btrData.kunda.matchesLagna ? (
                         <span className="text-green-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">check_circle</span> Matched</span>
                      ) : (
                         <span className="text-yellow-600 font-bold flex items-center gap-1"><span className="material-symbols-outlined text-sm">warning</span> Adjust Time</span>
                      )}
                   </div>
                </div>

                {/* Pranapada */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20">
                   <h3 className="text-lg font-bold border-b border-outline/10 pb-2 mb-3 text-on-surface">Pranapada Lagna</h3>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Pranapada Longitude:</span>
                      <span className="font-medium text-on-surface">{btrData.pranapada.longitude.toFixed(2)}°</span>
                   </div>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Pranapada Rasi:</span>
                      <span className="font-medium text-on-surface">{btrData.pranapada.rasi}</span>
                   </div>
                   <p className="text-sm text-on-surface/70 mt-3">
                     * Pranapada should ideally align with the Lagna, Navamsa Lagna, or their trines depending on the specific tradition followed by the astrologer.
                   </p>
                </div>

                {/* Gulika */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20">
                   <h3 className="text-lg font-bold border-b border-outline/10 pb-2 mb-3 text-on-surface">Gulika Alignment</h3>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Gulika Longitude (Lagna point):</span>
                      <span className="font-medium text-on-surface">{btrData.gulika.longitude.toFixed(2)}°</span>
                   </div>
                   <div className="flex justify-between items-center mb-2">
                      <span className="text-on-surface/70">Gulika Rasi:</span>
                      <span className="font-medium text-on-surface">{btrData.gulika.rasi}</span>
                   </div>
                   <p className="text-sm text-on-surface/70 mt-3">
                     * Traditional texts suggest examining Gulika&apos;s relationship with the natal Ascendant for rectification.
                   </p>
                </div>

                {/* D24 Chaturvimshamsha */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20">
                   <h3 className="text-lg font-bold border-b border-outline/10 pb-2 mb-3 text-on-surface">D24 (Chaturvimshamsha) - Educational Rectification</h3>
                   <p className="text-sm text-on-surface/70 mb-3">
                     The D24 chart is heavily utilized in Vedic Astrology to scrutinize educational milestones, intellect, and higher learning.
                   </p>
                   <ul className="text-sm text-on-surface list-disc pl-5 space-y-1">
                      <li><strong>Key Houses:</strong> The 4th (Primary), 5th (Intelligence), and 9th (Higher Education) houses and their lords are matched against real-world educational events.</li>
                      <li><strong>Event Verification:</strong> Astrologers verify if periods (Dashas) corresponding to major exams, college graduation, or educational breaks align with the planets placed in or ruling these key D24 houses.</li>
                      <li><strong>Rectification Action:</strong> If a known educational achievement occurred but the operative planetary periods do not reflect it in the D24 chart, the birth time is shifted slightly until the chart aligns with the reality of the native&apos;s educational history.</li>
                   </ul>
                </div>

                {/* D60 Shashtiamsha */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-outline/20">
                   <h3 className="text-lg font-bold border-b border-outline/10 pb-2 mb-3 text-on-surface">D60 (Shashtiamsha) - Micro-Tuning & Karma</h3>
                   <p className="text-sm text-on-surface/70 mb-3">
                     The D60 chart is the most sensitive divisional chart, changing its Ascendant approximately every 2 minutes (0.5 degrees). It represents past-life karma and the finest grain of destiny.
                   </p>
                   <ul className="text-sm text-on-surface list-disc pl-5 space-y-1">
                      <li><strong>Ultimate Verification:</strong> Often used as the final step in rectification to fine-tune a birth time to the exact minute or second.</li>
                      <li><strong>Shashtiamsha Deities:</strong> Each of the 60 divisions is assigned a specific deity (e.g., Ghora, Amrita, Kala). The nature of the deity ruling the D60 Ascendant must resonate deeply with the native&apos;s core life path and inherent nature.</li>
                      <li><strong>Event Granularity:</strong> It is used to differentiate between twins or to validate extremely specific, unique life events that are not fully explained by the D1 or D9 charts.</li>
                   </ul>
                </div>

             </div>
          </div>
        ) : (
           <div className="text-center p-10 font-bold text-text-muted">Loading chart data...</div>
        )}
      </main>

      <ExploreTools currentPath="/btr" />
      <Footer />
    </div>
  );
}
