// Iconos.jsx

import React from 'react';

export const IconEasy = ({ size = 100, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <rect width="9" height="9" x="1.5" y="1.5" rx="1">
      <animate id="easyAnim1" attributeName="x" begin="0;easyAnim4.end+0.15s" dur="0.6s" keyTimes="0;.2;1" values="1.5;.5;1.5" />
      <animate attributeName="y" begin="0;easyAnim4.end+0.15s" dur="0.6s" keyTimes="0;.2;1" values="1.5;.5;1.5" />
      <animate attributeName="width" begin="0;easyAnim4.end+0.15s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
      <animate attributeName="height" begin="0;easyAnim4.end+0.15s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
    </rect>
    <rect width="9" height="9" x="13.5" y="1.5" rx="1">
      <animate attributeName="x" begin="easyAnim1.begin+0.15s" dur="0.6s" keyTimes="0;.2;1" values="13.5;12.5;13.5" />
      <animate attributeName="y" begin="easyAnim1.begin+0.15s" dur="0.6s" keyTimes="0;.2;1" values="1.5;.5;1.5" />
      <animate attributeName="width" begin="easyAnim1.begin+0.15s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
      <animate attributeName="height" begin="easyAnim1.begin+0.15s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
    </rect>
    <rect width="9" height="9" x="13.5" y="13.5" rx="1">
      <animate attributeName="x" begin="easyAnim1.begin+0.3s" dur="0.6s" keyTimes="0;.2;1" values="13.5;12.5;13.5" />
      <animate attributeName="y" begin="easyAnim1.begin+0.3s" dur="0.6s" keyTimes="0;.2;1" values="13.5;12.5;13.5" />
      <animate attributeName="width" begin="easyAnim1.begin+0.3s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
      <animate attributeName="height" begin="easyAnim1.begin+0.3s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
    </rect>
    <rect width="9" height="9" x="1.5" y="13.5" rx="1">
      <animate id="easyAnim4" attributeName="x" begin="easyAnim1.begin+0.45s" dur="0.6s" keyTimes="0;.2;1" values="1.5;.5;1.5" />
      <animate attributeName="y" begin="easyAnim1.begin+0.45s" dur="0.6s" keyTimes="0;.2;1" values="13.5;12.5;13.5" />
      <animate attributeName="width" begin="easyAnim1.begin+0.45s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
      <animate attributeName="height" begin="easyAnim1.begin+0.45s" dur="0.6s" keyTimes="0;.2;1" values="9;11;9" />
    </rect>
  </svg>
);

export const IconHard = ({ size = 100, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <rect width="10" height="10" x="1" y="1" rx="1">
      <animate id="hardAnim1" fill="freeze" attributeName="x" begin="0;hardAnim8.end" dur="0.2s" values="1;13"/>
      <animate id="hardAnim2" fill="freeze" attributeName="y" begin="hardAnim5.end" dur="0.2s" values="1;13"/>
      <animate id="hardAnim3" fill="freeze" attributeName="x" begin="hardAnim6.end" dur="0.2s" values="13;1"/>
      <animate id="hardAnim4" fill="freeze" attributeName="y" begin="hardAnim7.end" dur="0.2s" values="13;1"/>
    </rect>
    <rect width="10" height="10" x="1" y="13" rx="1">
      <animate id="hardAnim5" fill="freeze" attributeName="y" begin="hardAnim1.end" dur="0.2s" values="13;1"/>
      <animate id="hardAnim6" fill="freeze" attributeName="x" begin="hardAnim2.end" dur="0.2s" values="1;13"/>
      <animate id="hardAnim7" fill="freeze" attributeName="y" begin="hardAnim3.end" dur="0.2s" values="1;13"/>
      <animate id="hardAnim8" fill="freeze" attributeName="x" begin="hardAnim4.end" dur="0.2s" values="13;1"/>
    </rect>
  </svg>
);

export const IconEspecial = ({ size = 100, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <rect width="10" height="10" x="1" y="1" rx="1">
      <animate id="espAnim1" fill="freeze" attributeName="x" begin="0;espAnim12.end" dur="0.2s" values="1;13"/>
      <animate id="espAnim2" fill="freeze" attributeName="y" begin="espAnim9.end" dur="0.2s" values="1;13"/>
      <animate id="espAnim3" fill="freeze" attributeName="x" begin="espAnim10.end" dur="0.2s" values="13;1"/>
      <animate id="espAnim4" fill="freeze" attributeName="y" begin="espAnim11.end" dur="0.2s" values="13;1"/>
    </rect>
    <rect width="10" height="10" x="1" y="13" rx="1">
      <animate id="espAnim5" fill="freeze" attributeName="y" begin="espAnim1.end" dur="0.2s" values="13;1"/>
      <animate id="espAnim6" fill="freeze" attributeName="x" begin="espAnim2.end" dur="0.2s" values="1;13"/>
      <animate id="espAnim7" fill="freeze" attributeName="y" begin="espAnim3.end" dur="0.2s" values="1;13"/>
      <animate id="espAnim8" fill="freeze" attributeName="x" begin="espAnim4.end" dur="0.2s" values="13;1"/>
    </rect>
    <rect width="10" height="10" x="13" y="13" rx="1">
      <animate id="espAnim9" fill="freeze" attributeName="x" begin="espAnim5.end" dur="0.2s" values="13;1"/>
      <animate id="espAnim10" fill="freeze" attributeName="y" begin="espAnim6.end" dur="0.2s" values="13;1"/>
      <animate id="espAnim11" fill="freeze" attributeName="x" begin="espAnim7.end" dur="0.2s" values="1;13"/>
      <animate id="espAnim12" fill="freeze" attributeName="y" begin="espAnim8.end" dur="0.2s" values="1;13"/>
    </rect>
  </svg>
);

export const IconEspecialHard = ({ size = 100, color = "currentColor", style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <rect width="7.33" height="7.33" x="1" y="1">
      <animate id="espHardAnim1" attributeName="x" begin="0;espHardAnim9.end+0.2s" dur="0.6s" values="1;4;1"/>
      <animate attributeName="y" begin="0;espHardAnim9.end+0.2s" dur="0.6s" values="1;4;1"/>
      <animate attributeName="width" begin="0;espHardAnim9.end+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="0;espHardAnim9.end+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="8.33" y="1">
      <animate attributeName="x" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="8.33;11.33;8.33"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="1;4;1"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="1" y="8.33">
      <animate attributeName="x" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="1;4;1"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="8.33;11.33;8.33"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.1s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="15.66" y="1">
      <animate attributeName="x" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="15.66;18.66;15.66"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="1;4;1"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="8.33" y="8.33">
      <animate attributeName="x" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="8.33;11.33;8.33"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="8.33;11.33;8.33"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="1" y="15.66">
      <animate attributeName="x" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="1;4;1"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="15.66;18.66;15.66"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.2s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="15.66" y="8.33">
      <animate attributeName="x" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="15.66;18.66;15.66"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="8.33;11.33;8.33"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="8.33" y="15.66">
      <animate attributeName="x" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="8.33;11.33;8.33"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="15.66;18.66;15.66"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.3s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
    <rect width="7.33" height="7.33" x="15.66" y="15.66">
      <animate id="espHardAnim9" attributeName="x" begin="espHardAnim1.begin+0.4s" dur="0.6s" values="15.66;18.66;15.66"/>
      <animate attributeName="y" begin="espHardAnim1.begin+0.4s" dur="0.6s" values="15.66;18.66;15.66"/>
      <animate attributeName="width" begin="espHardAnim1.begin+0.4s" dur="0.6s" values="7.33;1.33;7.33"/>
      <animate attributeName="height" begin="espHardAnim1.begin+0.4s" dur="0.6s" values="7.33;1.33;7.33"/>
    </rect>
  </svg>
);