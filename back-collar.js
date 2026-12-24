(() => {
  document.querySelectorAll('.wow-shirts .stage').forEach(stage => {
    const labels = document.createElement('div');
    labels.className = 'shirt-view-labels';
    labels.setAttribute('aria-hidden','true');
    labels.innerHTML = '<span>Front</span><span>Back</span>';
    stage.append(labels);
  });
})();
