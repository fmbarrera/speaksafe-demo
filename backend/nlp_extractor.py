import re
from models import IncidentCategory, Severity

class NLPExtractor:
    """Simple keyword-based extraction for MVP"""
    
    @staticmethod
    def extract_category(text: str) -> IncidentCategory:
        """Extract incident category from text"""
        text_lower = text.lower()
        
        contamination_keywords = [
            "contamination", "contaminated", "sterile", "sterility", 
            "dirty", "unclean", "bacteria", "particle", "foreign material",
            "cleanroom", "gowning", "aseptic"
        ]
        
        assembly_keywords = [
            "assembly", "assembled", "wrong part", "missing part",
            "incorrect", "misaligned", "crooked", "broken", "damaged",
            "defect", "screw", "component", "fastener", "torque"
        ]
        
        contamination_score = sum(1 for kw in contamination_keywords if kw in text_lower)
        assembly_score = sum(1 for kw in assembly_keywords if kw in text_lower)
        
        if contamination_score > assembly_score:
            return IncidentCategory.CONTAMINATION
        else:
            return IncidentCategory.ASSEMBLY
    
    @staticmethod
    def extract_severity(text: str) -> Severity:
        """Extract severity from text"""
        text_lower = text.lower()
        
        high_keywords = [
            "major", "critical", "severe", "serious", "emergency",
            "patient risk", "injury", "stopped", "shutdown", "halt"
        ]
        
        low_keywords = [
            "minor", "small", "no injury", "no harm", "cosmetic",
            "near miss", "caught early", "prevented"
        ]
        
        if any(kw in text_lower for kw in high_keywords):
            return Severity.HIGH
        elif any(kw in text_lower for kw in low_keywords):
            return Severity.LOW
        else:
            return Severity.MEDIUM
    
    @staticmethod
    def extract_downtime(text: str) -> int | None:
        """Extract downtime in minutes"""
        patterns = [
            r'(\d+)\s*minutes?',
            r'(\d+)\s*mins?',
            r'(\d+)\s*hours?\s*(?:and\s*)?(\d+)?\s*minutes?',
            r'(\d+)\s*hrs?',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text.lower())
            if match:
                if 'hour' in pattern or 'hr' in pattern:
                    hours = int(match.group(1))
                    minutes = int(match.group(2)) if match.group(2) else 0
                    return hours * 60 + minutes
                else:
                    return int(match.group(1))
        
        return None
    
    @staticmethod
    def extract_scrap_quantity(text: str) -> int | None:
        """Extract scrap quantity"""
        patterns = [
            r'(\d+)\s*units?',
            r'(\d+)\s*pieces?',
            r'(\d+)\s*parts?',
            r'scrapped?\s*(\d+)',
            r'(\d+)\s*scrapped?',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text.lower())
            if match:
                return int(match.group(1))
        
        return None
    
    @staticmethod
    def extract_suspected_cause(text: str) -> str | None:
        """Extract suspected cause - look for common patterns"""
        text_lower = text.lower()
        
        cause_patterns = [
            r'(?:because|due to|caused by|reason|suspect)\s+([^.!?]+)',
            r'(?:think|believe|seems?)\s+(?:it\'s|its|it was)\s+([^.!?]+)',
        ]
        
        for pattern in cause_patterns:
            match = re.search(pattern, text_lower)
            if match:
                cause = match.group(1).strip()
                # Limit to first 100 chars
                return cause[:100] if len(cause) > 100 else cause
        
        return None
    
    @staticmethod
    def extract_line(text: str) -> str | None:
        """Extract line number"""
        patterns = [
            r'line\s*(\d+)',
            r'production\s*line\s*(\d+)',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text.lower())
            if match:
                return f"Line {match.group(1)}"
        
        return None
    
    @staticmethod
    def extract_reporter_name(text: str) -> str | None:
        """Extract reporter name from text"""
        # Patterns to match name introductions
        patterns = [
            # Match "This is/I am/My name is [Name]" - case insensitive intro
            r'(?:this is|I am|i am|I\'m|i\'m|my name is|My name is)\s+([A-Z][a-z]+\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\b',
            # Match "[Name] reporting" or "[Name] here"
            r'\b([A-Z][a-z]+\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\s+(?:here|reporting)\b',
        ]
        
        for pattern in patterns:
            match = re.search(pattern, text)
            if match:
                name = match.group(1).strip()
                words = name.split()
                # Return name if it's 2-3 words and doesn't contain common non-name words
                if 2 <= len(words) <= 3:
                    common_words = {'reporting', 'here', 'there', 'issue', 'problem', 'major', 'minor', 'critical'}
                    if not any(word.lower() in common_words for word in words):
                        return name
        
        return None
    
    @staticmethod
    def extract_all_fields(text: str) -> dict:
        """Extract all fields from text"""
        return {
            "category": NLPExtractor.extract_category(text),
            "severity": NLPExtractor.extract_severity(text),
            "downtime_minutes": NLPExtractor.extract_downtime(text),
            "scrap_quantity": NLPExtractor.extract_scrap_quantity(text),
            "suspected_cause": NLPExtractor.extract_suspected_cause(text),
            "line": NLPExtractor.extract_line(text),
            "reporter": NLPExtractor.extract_reporter_name(text),
        }
