import { useLanguage } from "@/i18n/LanguageProvider";

interface EducationTabProps {
  isDarkMode: boolean;
}

const EducationTab = ({ isDarkMode }: EducationTabProps) => {
  const { t } = useLanguage();
  return (
    <div className="space-y-4">
      <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
        isDarkMode 
          ? 'text-blue-400' 
          : 'text-blue-700'
      }`}>{t("Formação")}</h3>
      <div className={`rounded-lg p-4 transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-700/50' 
          : 'bg-slate-100'
      }`}>
        <h4 className={`font-semibold mb-2 transition-colors duration-300 ${
          isDarkMode 
            ? 'text-white' 
            : 'text-slate-800'
        }`}>{t("GRADUAÇÃO (CIÊNCIA DA COMPUTAÇÃO)")}</h4>
        <p className={`text-sm mb-2 transition-colors duration-300 ${
          isDarkMode 
            ? 'text-blue-400' 
            : 'text-blue-700'
        }`}>CESAR School, Recife</p>
        <p className={`text-sm transition-colors duration-300 ${
          isDarkMode 
            ? 'text-gray-400' 
            : 'text-slate-500'
        }`}>{t("Graduação concluída em 2026")}</p>
      </div>
    </div>
  );
};

export default EducationTab;
