/* Load the synthetic merchant on the first visit. */
if(lifecycleMode){view='lifecycle';render();}else if (!location.hash) {
  if (!cApp()) {
    j.logged=true;
    j.developer='Demo Developer';
    j.org='Demo Commerce';
    j.appName='Demo Messaging';
    j.baName='Demo Store';
    jOrgSubmit();
    jOrgApprove();
    jCreateApp();
    cu.selection=['business'];
    cAdd();
    cEnableTest('marketing');
    jBASubmit();
    jBAApprove();
    j.token=true;
    jSecurity();
    jVerifyCallback();
  }
  bpMode(true);
}

if(!lifecycleMode)render();