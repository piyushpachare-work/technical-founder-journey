import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Grid,
    Chip,
    LinearProgress,
} from '@mui/material';
import {
    Timer,
    MenuBook,
    TrendingUp,
    Psychology,
    Security,
    Code,
    Storage,
    ArrowForward,
} from '@mui/icons-material';
import AGCard from '../components/AGCard';
import AGButton from '../components/AGButton';
import { SOLO_FOUNDER_CURRICULUM } from '../data/mockData';
import { motion } from 'framer-motion';

const getTypeIcon = (type) => {
    switch (type) {
        case 'foundation': return <MenuBook />;
        case 'strategy': return <TrendingUp />;
        case 'mindset': return <Psychology />;
        case 'principles': return <Security />;
        case 'technical': return <Code />;
        default: return <MenuBook />;
    }
};

const SoloFounderCurriculum = () => {
    const navigate = useNavigate();
    const curriculum = SOLO_FOUNDER_CURRICULUM;

    // Calculate total hours
    const totalHours = curriculum.chapters.reduce((acc, ch) => {
        const hours = parseInt(ch.duration) || 0;
        return acc + hours;
    }, 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Hero Section */}
            <Box sx={{ mb: 6 }}>
                <Chip
                    label={curriculum.batch}
                    size="small"
                    sx={{ mb: 2, bgcolor: '#7C4DFF20', color: '#7C4DFF', fontWeight: 600 }}
                />
                <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>
                    {curriculum.title}
                </Typography>
                <Typography variant="h5" sx={{ color: 'text.secondary', mb: 3, maxWidth: 700 }}>
                    {curriculum.subtitle}
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, maxWidth: 800 }}>
                    {curriculum.description}
                </Typography>

                {/* Stats */}
                <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#7C4DFF' }}>
                            {curriculum.chapters.length}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Chapters</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#7C4DFF' }}>
                            {totalHours}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Hours</Typography>
                    </Box>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#7C4DFF' }}>
                            7
                        </Typography>
                        <Typography variant="body2" color="text.secondary">Projects</Typography>
                    </Box>
                </Box>
            </Box>

            {/* Overall Progress */}
            <AGCard sx={{ p: 3, mb: 5, bgcolor: '#7C4DFF08' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle1" fontWeight={600}>Your Progress</Typography>
                    <Typography variant="body2" color="text.secondary">0 of {curriculum.chapters.length} chapters completed</Typography>
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={0}
                    sx={{ height: 8, borderRadius: 4, '& .MuiLinearProgress-bar': { bgcolor: '#7C4DFF' } }}
                />
            </AGCard>

            {/* Chapter Cards */}
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                Curriculum Chapters
            </Typography>
            <Grid container spacing={3}>
                {curriculum.chapters.map((chapter, index) => (
                    <Grid item xs={12} md={6} key={chapter.id}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <AGCard
                                sx={{
                                    p: 3,
                                    height: '100%',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    borderLeft: `4px solid ${chapter.color}`,
                                    '&:hover': {
                                        transform: 'translateX(4px)',
                                        boxShadow: 4,
                                    }
                                }}
                                onClick={() => navigate(`/curriculum/chapter/${chapter.id}`)}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                                    <Box
                                        sx={{
                                            p: 1.5,
                                            borderRadius: 2,
                                            bgcolor: chapter.color + '15',
                                            color: chapter.color,
                                            display: 'flex',
                                        }}
                                    >
                                        {getTypeIcon(chapter.type)}
                                    </Box>
                                    <Box sx={{ flex: 1 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                            <Typography variant="caption" sx={{ color: chapter.color, fontWeight: 700 }}>
                                                CHAPTER {chapter.number}
                                            </Typography>
                                            <Chip
                                                label={chapter.duration}
                                                size="small"
                                                icon={<Timer sx={{ fontSize: 12 }} />}
                                                sx={{ height: 20, fontSize: '0.7rem' }}
                                            />
                                        </Box>
                                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                                            {chapter.title}
                                        </Typography>
                                        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                                            {chapter.description}
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                            {chapter.topics.slice(0, 3).map((topic, i) => (
                                                <Chip
                                                    key={i}
                                                    label={topic}
                                                    size="small"
                                                    sx={{ fontSize: '0.65rem', height: 20, bgcolor: 'rgba(0,0,0,0.04)' }}
                                                />
                                            ))}
                                            {chapter.topics.length > 3 && (
                                                <Chip
                                                    label={`+${chapter.topics.length - 3}`}
                                                    size="small"
                                                    sx={{ fontSize: '0.65rem', height: 20, bgcolor: 'rgba(0,0,0,0.04)' }}
                                                />
                                            )}
                                        </Box>
                                    </Box>
                                    <ArrowForward sx={{ color: 'text.disabled' }} />
                                </Box>
                            </AGCard>
                        </motion.div>
                    </Grid>
                ))}
            </Grid>

            {/* CTA */}
            <Box sx={{ textAlign: 'center', mt: 6, p: 4, bgcolor: '#7C4DFF08', borderRadius: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    Ready to Start Your Journey?
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Begin with Chapter 1 and build your foundation as a solo technical founder.
                </Typography>
                <AGButton
                    variant="contained"
                    size="large"
                    onClick={() => navigate('/curriculum/chapter/ch-1-foundation')}
                    sx={{ bgcolor: '#7C4DFF', '&:hover': { bgcolor: '#6C3AEF' } }}
                >
                    Start Chapter 1
                </AGButton>
            </Box>
        </motion.div>
    );
};

export default SoloFounderCurriculum;
