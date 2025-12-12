import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { GraduationCap, User, Mail, Award, BookOpen } from 'lucide-react';

const StudentDashboard = () => {
  const { t } = useLanguage();
  const { user, getMarksForStudent } = useAuth();

  const studentMarks = user ? getMarksForStudent(user.email) : undefined;

  const calculatePercentage = () => {
    if (!studentMarks) return 0;
    const totalMarks = studentMarks.subjects.reduce((acc, s) => acc + s.marks, 0);
    const totalMaxMarks = studentMarks.subjects.reduce((acc, s) => acc + s.maxMarks, 0);
    return Math.round((totalMarks / totalMaxMarks) * 100);
  };

  const getGradeLabel = (percentage: number) => {
    if (percentage >= 90) return { label: 'A+', color: 'text-green-600' };
    if (percentage >= 80) return { label: 'A', color: 'text-green-500' };
    if (percentage >= 70) return { label: 'B+', color: 'text-blue-500' };
    if (percentage >= 60) return { label: 'B', color: 'text-blue-400' };
    if (percentage >= 50) return { label: 'C', color: 'text-yellow-500' };
    return { label: 'D', color: 'text-red-500' };
  };

  const percentage = calculatePercentage();
  const gradeInfo = getGradeLabel(percentage);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20 bg-muted">
        {/* Header */}
        <section className="hero-gradient py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <GraduationCap className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground">
                  {t('welcomeBack')}, {user?.name}
                </h1>
                <p className="text-primary-foreground/80 capitalize">
                  {user?.role === 'parent' ? 'Parent Dashboard' : 'Student Dashboard'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <div className="bg-card rounded-2xl p-6 card-shadow">
                <h2 className="font-heading text-lg font-bold text-foreground mb-6">
                  Profile Details
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                    <User className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">{t('name')}</div>
                      <div className="font-medium text-foreground">{user?.name}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <div className="text-sm text-muted-foreground">{t('email')}</div>
                      <div className="font-medium text-foreground">{user?.email}</div>
                    </div>
                  </div>
                  {studentMarks && (
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <div>
                        <div className="text-sm text-muted-foreground">{t('grade')}</div>
                        <div className="font-medium text-foreground">{studentMarks.grade}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Marks Card */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-6 md:p-8 card-shadow">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground flex items-center gap-2">
                      <Award className="h-6 w-6 text-secondary" />
                      {t('yourMarks')}
                    </h2>
                    {studentMarks && (
                      <div className="text-right">
                        <div className={`text-3xl font-bold font-heading ${gradeInfo.color}`}>
                          {gradeInfo.label}
                        </div>
                        <div className="text-sm text-muted-foreground">{percentage}%</div>
                      </div>
                    )}
                  </div>

                  {!studentMarks ? (
                    <div className="text-center py-12">
                      <Award className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                        {t('noMarksYet')}
                      </h3>
                      <p className="text-muted-foreground">
                        Your marks will appear here once your teacher uploads them.
                      </p>
                    </div>
                  ) : (
                    <div className="border rounded-xl overflow-hidden">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted">
                            <TableHead>{t('subject')}</TableHead>
                            <TableHead className="text-center">{t('marks')}</TableHead>
                            <TableHead className="text-center">Max</TableHead>
                            <TableHead className="text-center">%</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {studentMarks.subjects.map((subject, index) => {
                            const subjectPercentage = Math.round((subject.marks / subject.maxMarks) * 100);
                            const subjectGrade = getGradeLabel(subjectPercentage);
                            return (
                              <TableRow key={index}>
                                <TableCell className="font-medium">{subject.name}</TableCell>
                                <TableCell className="text-center font-semibold">
                                  {subject.marks}
                                </TableCell>
                                <TableCell className="text-center text-muted-foreground">
                                  {subject.maxMarks}
                                </TableCell>
                                <TableCell className={`text-center font-semibold ${subjectGrade.color}`}>
                                  {subjectPercentage}%
                                </TableCell>
                              </TableRow>
                            );
                          })}
                          <TableRow className="bg-muted/50 font-semibold">
                            <TableCell>Total</TableCell>
                            <TableCell className="text-center">
                              {studentMarks.subjects.reduce((acc, s) => acc + s.marks, 0)}
                            </TableCell>
                            <TableCell className="text-center">
                              {studentMarks.subjects.reduce((acc, s) => acc + s.maxMarks, 0)}
                            </TableCell>
                            <TableCell className={`text-center ${gradeInfo.color}`}>
                              {percentage}%
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default StudentDashboard;
