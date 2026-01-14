import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Chip,
    Breadcrumbs,
    Link,
    Divider,
    Grid,
    IconButton,
} from '@mui/material';
import {
    ArrowBack,
    ArrowForward,
    Timer,
    CheckCircle,
    Lightbulb,
    MenuBook,
    Code,
    Build,
    TipsAndUpdates,
} from '@mui/icons-material';
import AGCard from '../components/AGCard';
import AGButton from '../components/AGButton';
import { CHAPTER_CONTENT, SOLO_FOUNDER_CURRICULUM } from '../data/mockData';
import { motion } from 'framer-motion';

const SoloFounderChapter = () => {
    const { chapterId } = useParams();
    const navigate = useNavigate();

    const content = CHAPTER_CONTENT[chapterId];
    const chapters = SOLO_FOUNDER_CURRICULUM.chapters;
    const chapterIndex = chapters.findIndex(ch => ch.id === chapterId);
    const chapterMeta = chapters[chapterIndex];

    if (!content || !chapterMeta) {
        return (
            <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h5">Chapter not found</Typography>
                <AGButton onClick={() => navigate('/curriculum')} sx={{ mt: 2 }}>
                    Back to Curriculum
                </AGButton>
            </Box>
        );
    }

    const prevChapter = chapterIndex > 0 ? chapters[chapterIndex - 1] : null;
    const nextChapter = chapterIndex < chapters.length - 1 ? chapters[chapterIndex + 1] : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Breadcrumb */}
            <Box sx={{ mb: 3 }}>
                <Breadcrumbs>
                    <Link
                        underline="hover"
                        color="inherit"
                        onClick={() => navigate('/')}
                        sx={{ cursor: 'pointer', fontSize: '0.875rem' }}
                    >
                        Dashboard
                    </Link>
                    <Link
                        underline="hover"
                        color="inherit"
                        onClick={() => navigate('/curriculum')}
                        sx={{ cursor: 'pointer', fontSize: '0.875rem' }}
                    >
                        Curriculum
                    </Link>
                    <Typography color="text.primary" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                        Chapter {content.number}
                    </Typography>
                </Breadcrumbs>
            </Box>

            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 4 }}>
                <IconButton
                    onClick={() => navigate('/curriculum')}
                    sx={{ bgcolor: 'background.paper', boxShadow: 1 }}
                >
                    <ArrowBack />
                </IconButton>
                <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                        <Chip
                            label={`Chapter ${content.number}`}
                            size="small"
                            sx={{ bgcolor: chapterMeta.color + '20', color: chapterMeta.color, fontWeight: 700 }}
                        />
                        <Chip
                            label={content.duration}
                            size="small"
                            icon={<Timer sx={{ fontSize: 14 }} />}
                            variant="outlined"
                        />
                        <Chip
                            label={content.type}
                            size="small"
                            variant="outlined"
                        />
                    </Box>
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
                        {content.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {content.subtitle}
                    </Typography>
                </Box>
            </Box>

            {/* Main Content Grid */}
            <Grid container spacing={4}>
                {/* Left Column - Main Content */}
                <Grid item xs={12} lg={8}>
                    {/* Theory Section */}
                    {content.theory && (
                        <AGCard sx={{ p: 4, mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <MenuBook sx={{ color: chapterMeta.color }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                    {content.theory.title}
                                </Typography>
                            </Box>

                            {content.theory.sections.map((section, i) => (
                                <Box key={i} sx={{ mb: 4 }}>
                                    <Typography
                                        variant="h6"
                                        sx={{ fontWeight: 600, mb: 2, color: chapterMeta.color }}
                                    >
                                        {section.heading}
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            lineHeight: 1.9,
                                            color: 'text.secondary',
                                            whiteSpace: 'pre-line',
                                            '& strong': { color: 'text.primary', fontWeight: 600 }
                                        }}
                                        dangerouslySetInnerHTML={{
                                            __html: section.content
                                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                                .replace(/\n/g, '<br/>')
                                        }}
                                    />
                                    {i < content.theory.sections.length - 1 && (
                                        <Divider sx={{ mt: 3 }} />
                                    )}
                                </Box>
                            ))}
                        </AGCard>
                    )}

                    {/* Examples Section */}
                    {content.examples && content.examples.length > 0 && (
                        <AGCard sx={{ p: 4, mb: 3, bgcolor: '#FFF8E1' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <TipsAndUpdates sx={{ color: '#F59E0B' }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                    Real Examples
                                </Typography>
                            </Box>

                            {content.examples.map((example, i) => (
                                <Box key={i} sx={{ mb: 3 }}>
                                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                                        {example.title}
                                    </Typography>
                                    <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
                                        {example.description}
                                    </Typography>
                                    <Box sx={{
                                        p: 2,
                                        bgcolor: 'rgba(245, 158, 11, 0.1)',
                                        borderRadius: 2,
                                        borderLeft: '3px solid #F59E0B'
                                    }}>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            <Lightbulb sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle', color: '#F59E0B' }} />
                                            {example.lesson}
                                        </Typography>
                                    </Box>
                                    {i < content.examples.length - 1 && <Divider sx={{ mt: 3 }} />}
                                </Box>
                            ))}
                        </AGCard>
                    )}

                    {/* Key Takeaways Section */}
                    {content.keyTakeaways && content.keyTakeaways.length > 0 && (
                        <AGCard sx={{ p: 4, mb: 3, bgcolor: '#E8F5E9' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <CheckCircle sx={{ color: '#10B981' }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                    Key Takeaways
                                </Typography>
                            </Box>

                            {content.keyTakeaways.map((takeaway, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
                                    <CheckCircle sx={{ color: '#10B981', fontSize: 20, mt: 0.3 }} />
                                    <Typography variant="body1">
                                        {takeaway}
                                    </Typography>
                                </Box>
                            ))}
                        </AGCard>
                    )}

                    {/* Project Section */}
                    {content.project && (
                        <AGCard sx={{
                            p: 4,
                            mb: 3,
                            background: `linear-gradient(135deg, ${chapterMeta.color}15 0%, ${chapterMeta.color}05 100%)`
                        }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <Code sx={{ color: chapterMeta.color }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                    Build Project
                                </Typography>
                            </Box>

                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                {content.project.title}
                            </Typography>

                            <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                                {content.project.description}
                            </Typography>

                            {content.project.features && (
                                <Box sx={{ mb: 3 }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                        Features to Implement:
                                    </Typography>
                                    {content.project.features.map((feature, i) => (
                                        <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                            <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: chapterMeta.color }} />
                                            <Typography variant="body2" color="text.secondary">{feature}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            )}

                            {content.project.successCriteria && (
                                <Box sx={{
                                    p: 2,
                                    bgcolor: 'rgba(16, 185, 129, 0.1)',
                                    borderRadius: 2,
                                    border: '1px solid rgba(16, 185, 129, 0.2)'
                                }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#10B981' }}>
                                        Success Criteria:
                                    </Typography>
                                    {content.project.successCriteria.map((criteria, i) => (
                                        <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                            <CheckCircle sx={{ fontSize: 14, color: '#10B981' }} />
                                            <Typography variant="body2">{criteria}</Typography>
                                        </Box>
                                    ))}
                                </Box>
                            )}
                        </AGCard>
                    )}
                </Grid>

                {/* Right Column - Sidebar */}
                <Grid item xs={12} lg={4}>
                    {/* Topics Covered */}
                    {chapterMeta.topics && chapterMeta.topics.length > 0 && (
                        <AGCard sx={{ p: 3, mb: 3 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                                Topics Covered
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {chapterMeta.topics.map((topic, i) => (
                                    <Chip
                                        key={i}
                                        label={topic}
                                        size="small"
                                        sx={{ bgcolor: 'rgba(0,0,0,0.05)' }}
                                    />
                                ))}
                            </Box>
                        </AGCard>
                    )}

                    {/* Tools */}
                    {content.tools && content.tools.length > 0 && (
                        <AGCard sx={{ p: 3, mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <Build sx={{ fontSize: 20, color: 'text.secondary' }} />
                                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                    Tools & Technologies
                                </Typography>
                            </Box>
                            {content.tools.map((tool, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: chapterMeta.color }} />
                                    <Typography variant="body2">{tool}</Typography>
                                </Box>
                            ))}
                        </AGCard>
                    )}

                    {/* Chapter Resources */}
                    <AGCard sx={{ p: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                            Chapter Resources
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <AGButton variant="outlined" fullWidth size="small">
                                Download Worksheet
                            </AGButton>
                            <AGButton variant="outlined" fullWidth size="small">
                                View Checklist
                            </AGButton>
                            <AGButton variant="outlined" fullWidth size="small">
                                Join Discussion
                            </AGButton>
                        </Box>
                    </AGCard>
                </Grid>
            </Grid>

            {/* Chapter Navigation */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                mt: 5,
                pt: 3,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                {prevChapter ? (
                    <AGButton
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate(`/curriculum/chapter/${prevChapter.id}`)}
                    >
                        Previous: {prevChapter.title}
                    </AGButton>
                ) : (
                    <Box />
                )}
                {nextChapter && (
                    <AGButton
                        variant="contained"
                        endIcon={<ArrowForward />}
                        onClick={() => navigate(`/curriculum/chapter/${nextChapter.id}`)}
                        sx={{ bgcolor: chapterMeta.color, '&:hover': { bgcolor: chapterMeta.color } }}
                    >
                        Next: {nextChapter.title}
                    </AGButton>
                )}
            </Box>
        </motion.div>
    );
};

export default SoloFounderChapter;
