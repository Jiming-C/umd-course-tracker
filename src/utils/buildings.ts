export const buildingMap = {
    'IRB': 'Brendan Iribe Center for Computer Science and Engineering',
    'CSI': 'Computer Science Instructional Center',
    'AVW': 'A.V. Williams Building',
    'ESJ': 'Edward St. John Learning and Teaching Center',
    'ATL': 'Atlantic Building',
    'ARM': 'Armory',
    'ASY': 'Art-Sociology Building',
    'BPS': 'Biology-Psychology Building',
    'CHE': 'Chemical and Nuclear Engineering Building',
    'CHM': 'Chemistry Building',
    'EGL': 'Glenn L. Martin Hall',
    'JMZ': 'Jimenez Hall',
    'JMP': 'Jull Hall',
    'KEY': 'Francis Scott Key Hall',
    'LEF': 'LeFrak Hall',
    'MCB': 'Microbiology Building',
    'MTH': 'Kirwan Hall',
    'MMH': 'Mimi and Peter Haas Hall',
    'PHY': 'Physics Building',
    'PLS': 'Plant Sciences Building',
    'REG': 'Regents Drive Garage',
    'SKD': 'Skinner Building',
    'SQH': 'Susquehanna Hall',
    'TWS': 'Tawes Hall',
    'TYD': 'Tydings Hall',
    'VMH': 'Van Munching Hall',
};

export const getBuildingName = (code) => {
    return buildingMap[code] || `${code} Building, University of Maryland`;
};
